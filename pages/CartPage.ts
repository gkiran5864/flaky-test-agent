import type { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly items: Locator;
  readonly empty: Locator;
  readonly subtotal: Locator;
  readonly discount: Locator;
  readonly grandTotal: Locator;
  readonly couponMessage: Locator;

  constructor(private page: Page) {
    this.items = page.getByRole('list', { name: 'Cart items' }).getByRole('listitem');
    this.empty = page.getByTestId('empty');
    this.subtotal = page.getByTestId('subtotal');
    this.discount = page.getByTestId('discount');
    this.grandTotal = page.getByTestId('grand-total');
    this.couponMessage = page.getByTestId('coupon-msg');
  }

  quantity(product: string) {
    return this.page.getByTestId(`cart-qty-${product}`);
  }

  lineTotal(product: string) {
    return this.page.getByTestId(`line-${product}`);
  }

  async increase(product: string) {
    await this.page.getByRole('button', { name: `Increase ${product}` }).click();
  }

  async decrease(product: string) {
    await this.page.getByRole('button', { name: `Decrease ${product}` }).click();
  }

  async remove(product: string) {
    await this.page.getByRole('button', { name: `Remove ${product}` }).click();
  }

  async applyCoupon(code: string) {
    await this.page.getByLabel('Coupon').fill(code);
    await this.page.getByRole('button', { name: 'Apply' }).click();
  }

  async checkout() {
    await this.page.getByRole('button', { name: 'Checkout' }).click();
  }

  async continueShopping() {
    await this.page.getByRole('button', { name: 'Continue shopping' }).click();
  }
}
