import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly error: Locator;

  constructor(private page: Page) {
    this.error = page.getByRole('alert');
  }

  async open() {
    await this.page.goto('/');
  }

  async login(name: string, password: string) {
    await this.page.getByLabel('Username').fill(name);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}
