import { test, expect } from '../fixtures/test';
import { validUser, badLogins } from '../data/users';

test('valid user can sign in', { tag: '@smoke' }, async ({ loginPage, page }) => {
  await loginPage.login(validUser.name, validUser.password);
  await expect(page.getByText('Welcome, demo')).toBeVisible();
});

// Data-driven: one test body, many inputs
for (const bad of badLogins) {
  test(`rejects ${bad.title}`, async ({ loginPage }) => {
    await loginPage.login(bad.name, bad.password);
    await expect(loginPage.error).toHaveText('Wrong username or password');
  });
}
