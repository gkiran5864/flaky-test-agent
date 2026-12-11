import { test, expect } from '../fixtures/test';

test('cart shows what was added', async ({ shopPage, cartPage, page }) => {
  await shopPage.add('Hoodie', 2);
  await shopPage.add('Notebook');
  await shopPage.openCart();
  await expect(page).toHaveURL(/#\/cart/);
  await expect(cartPage.items).toHaveCount(2);
  await expect(cartPage.quantity('Hoodie')).toHaveText('2');
  await expect(cartPage.lineTotal('Hoodie')).toHaveText('100');
  await expect(cartPage.subtotal).toHaveText('108');
});

test('plus and minus work in the cart', async ({ shopPage, cartPage }) => {
  await shopPage.add('Cap');
  await shopPage.openCart();
  await cartPage.increase('Cap');
  await expect(cartPage.quantity('Cap')).toHaveText('2');
  await expect(cartPage.grandTotal).toHaveText('30');
  await cartPage.decrease('Cap');
  await expect(cartPage.grandTotal).toHaveText('15');
});

test('removing the last item empties the cart', async ({ shopPage, cartPage }) => {
  await shopPage.add('Notebook');
  await shopPage.openCart();
  await cartPage.remove('Notebook');
  await expect(cartPage.empty).toBeVisible();
});

test('an unknown coupon is rejected', async ({ shopPage, cartPage }) => {
  await shopPage.add('Hoodie');
  await shopPage.openCart();
  await cartPage.applyCoupon('FREE');
  await expect(cartPage.couponMessage).toContainText('Invalid coupon');
  await expect(cartPage.grandTotal).toHaveText('50');
});

test('continue shopping keeps the cart', async ({ shopPage, cartPage }) => {
  await shopPage.add('Cap');
  await shopPage.openCart();
  await cartPage.continueShopping();
  await expect(shopPage.count).toHaveText('1');
});
