# k6 performance test

The assessment allows a maximum of 10 virtual users and a maximum total duration of 3 minutes. Do not load test ParaBank or other public sites. Use only https://test-api.k6.io.

wallet-api.js is a starter against the practice API public read endpoint. Confirm current endpoint availability before running. Record command, environment, k6 version, date, actual output and errors. Do not fabricate measurements.

p95 is the response time at or below which 95% of requests completed. Error rate is the proportion of failed requests/checks. RPS is observed throughput. For money movement, correctness and idempotency matter as much as speed; load must not create duplicate debits or inconsistent ledger entries.