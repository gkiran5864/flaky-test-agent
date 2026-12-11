// These tests fail on purpose, some always and some only sometimes.
// Titles stay neutral so the agent cannot guess the cause from the name.
import { test, expect } from '../fixtures/test';

const planted = { tag: '@planted' };

test('product list is ready', planted, async ({ shopPage }) => {
  await expect(shopPage.products).toHaveCount(6, { timeout: 700 });
});

test('customer buys a mug', planted, async ({ shopPage }) => {
  await expect(shopPage.products).toHaveCount(6);
  await expect(shopPage.addButton('Mug')).toBeEnabled({ timeout: 1000 });
});

test('customer takes the deal', planted, async ({ shopPage, page }) => {
  await page.locator('#deal-btn').click({ timeout: 2000 });
  await expect(page.getByText('Deal saved')).toBeVisible();
});

test('delivery estimate appears', planted,
  async ({ shopPage, cartPage, checkoutPage }) => {
    await shopPage.add('T-shirt');
    await shopPage.openCart();
    await cartPage.checkout();
    await checkoutPage.checkDelivery();
    await expect(checkoutPage.shipping).toHaveText('Arrives in 3 days');
  });

test('coupon lowers the total', planted, async ({ shopPage, cartPage }) => {
  await shopPage.add('Hoodie');
  await shopPage.openCart();
  await cartPage.applyCoupon('SAVE10');
  await expect(shopPage.total).toHaveText('45');
});

test('one sticker goes in the cart', planted, async ({ shopPage }) => {
  await shopPage.add('Sticker');
  await expect(shopPage.count).toHaveText('1');
});
