import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';
const BASE_URL = __ENV.BASE_URL || 'https://test-api.k6.io';
const errorRate = new Rate('http_errors');
export const options = { stages: [{ duration: '30s', target: 10 }, { duration: '1m', target: 10 }, { duration: '15s', target: 0 }], thresholds: { http_req_duration: ['p(95)<800'], http_errors: ['rate<0.01'] } };
export function setup() {
  const suffix = String(Date.now()) + String(Math.floor(Math.random() * 10000));
  const username = 'qa_load_' + suffix; const password = 'LoadTest!' + suffix;
  const registration = http.post(BASE_URL + '/user/register/', JSON.stringify({ username, password }), { headers: { 'Content-Type': 'application/json' }, tags: { name: 'register' } });
  check(registration, { 'test user registered': r => r.status === 201 || r.status === 200 });
  if (registration.status !== 201 && registration.status !== 200) throw new Error('Registration failed: ' + registration.status);
  const login = http.post(BASE_URL + '/auth/token/login/', JSON.stringify({ username, password }), { headers: { 'Content-Type': 'application/json' }, tags: { name: 'login' } });
  check(login, { 'token returned': r => r.status === 200 && !!r.json('access') });
  if (login.status !== 200 || !login.json('access')) throw new Error('Token login failed');
  return { token: login.json('access') };
}
export default function (data) {
  const headers = { Authorization: 'Bearer ' + data.token, 'Content-Type': 'application/json' };
  const list = http.get(BASE_URL + '/my/crocodiles/', { headers, tags: { name: 'list_my_records' } });
  const listOk = check(list, { 'list records returns 200': r => r.status === 200, 'list response is an array': r => Array.isArray(r.json()) });
  errorRate.add(!listOk);
  const create = http.post(BASE_URL + '/my/crocodiles/', JSON.stringify({ name: 'QA synthetic record', sex: 'M', date_of_birth: '2001-01-01' }), { headers, tags: { name: 'create_record' } });
  const createOk = check(create, { 'create returns success': r => r.status === 201 || r.status === 200, 'created record has an id': r => !!r.json('id') });
  errorRate.add(!createOk); sleep(1);
}