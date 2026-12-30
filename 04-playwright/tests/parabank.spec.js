const { test, expect } = require('@playwright/test');
const { ParabankPage } = require('../pages/ParabankPage');

const unique = Date.now();
const user = {
  firstName: 'Test', lastName: 'Customer', ssn: String(unique).slice(-9),
  username: `qa_user_${unique}`, password: 'QaTest!234'
};

test('register a new customer with unique test data', async ({ page }) => {
  const app = new ParabankPage(page);
  await app.open();
  await app.register(user);
  await expect(page.locator('#rightPanel')).toContainText(/welcome|created|account/i);
});

test('show an error for an incorrect password', async ({ page }) => {
  const app = new ParabankPage(page);
  await app.open();
  await app.login('known_test_user', 'WrongPassword!123');
  await expect(page.locator('#rightPanel')).toContainText(/error|could not be verified|invalid/i);
});

test('open a savings account for the registered customer', async ({ page }) => {
  const app = new ParabankPage(page);
  await app.open();
  await app.login(user.username, user.password);
  await expect(page.locator('#leftPanel')).toContainText(/account services/i);
  await page.getByRole('link', { name: /open new account/i }).click();
  await page.locator('#type').selectOption({ label: /savings/i });
  const from = page.locator('#fromAccountId');
  await expect(from.locator('option')).toHaveCount(1, { timeout: 15000 });
  await page.getByRole('button', { name: /open new account/i }).click();
  await expect(page.locator('#rightPanel')).toContainText(/account opened|account number/i);
});

test('transfer between own accounts and verify transaction confirmation', async ({ page }) => {
  const app = new ParabankPage(page);
  await app.open();
  await app.login(user.username, user.password);
  await page.getByRole('link', { name: /transfer funds/i }).click();
  await page.locator('#amount').fill('10');
  const selects = page.locator('#fromAccountId, #toAccountId');
  await expect(selects.first().locator('option')).toHaveCount(1, { timeout: 15000 });
  await expect(selects.nth(1).locator('option')).toHaveCount(1, { timeout: 15000 });
  await page.getByRole('button', { name: /transfer/i }).click();
  await expect(page.locator('#rightPanel')).toContainText(/complete|transfer/i);
});
