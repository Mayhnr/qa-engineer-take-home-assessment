class ParabankPage {
  constructor(page) { this.page = page; }

  async open() { await this.page.goto('/index.htm'); }
  async register(user) {
    await this.page.getByRole('link', { name: /register/i }).click();
    await this.page.locator('#customer\.firstName').fill(user.firstName);
    await this.page.locator('#customer\.lastName').fill(user.lastName);
    await this.page.locator('#customer\.address\.street').fill('10 Test Street');
    await this.page.locator('#customer\.address\.city').fill('Lagos');
    await this.page.locator('#customer\.address\.state').fill('Lagos');
    await this.page.locator('#customer\.address\.zipCode').fill('100001');
    await this.page.locator('#customer\.phoneNumber').fill('08000000000');
    await this.page.locator('#customer\.ssn').fill(user.ssn);
    await this.page.locator('#customer\.username').fill(user.username);
    await this.page.locator('#customer\.password').fill(user.password);
    await this.page.locator('#repeatedPassword').fill(user.password);
    await this.page.getByRole('button', { name: /register/i }).click();
  }
  async login(username, password) {
    await this.page.locator('input[name="username"]').fill(username);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.getByRole('button', { name: /log in/i }).click();
  }
}
module.exports = { ParabankPage };
