import { test, expect } from '../fixtures/test';

test('checkout needs a name and address', async ({ shopPage, cartPage, checkoutPage }) => {
  await shopPage.add('Cap');
  await shopPage.openCart();
  await cartPage.checkout();
  await checkoutPage.placeOrder();
  await expect(checkoutPage.error).toHaveText('Please enter your name and address');
});

test('express delivery changes the order total', async ({ shopPage, cartPage, checkoutPage }) => {
  await shopPage.add('Cap');
  await shopPage.openCart();
  await cartPage.checkout();
  await expect(checkoutPage.orderTotal).toHaveText('20');
  await checkoutPage.chooseDelivery('Express');
  await expect(checkoutPage.orderTotal).toHaveText('30');
});

test('customer completes an order', { tag: '@smoke' },
  async ({ shopPage, cartPage, checkoutPage, page }) => {
    await shopPage.add('Hoodie', 2);
    await shopPage.openCart();
    await expect(cartPage.grandTotal).toHaveText('100');
    await cartPage.checkout();
    await expect(page).toHaveURL(/#\/checkout/);
    await checkoutPage.fillDetails('Asha Rao', '12 Main Street');
    await checkoutPage.chooseDelivery('Express');
    await checkoutPage.placeOrder();
    await expect(checkoutPage.thanks).toContainText('Asha Rao');
    await expect(checkoutPage.orderId).toHaveText(/QA-\d+/);
    await expect(checkoutPage.paid).toHaveText('115');
  });
