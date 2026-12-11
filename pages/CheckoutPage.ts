import type { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly error: Locator;
  readonly shipping: Locator;
  readonly orderTotal: Locator;
  readonly thanks: Locator;
  readonly orderId: Locator;
  readonly paid: Locator;

  constructor(private page: Page) {
    this.error = page.getByRole('alert');
    this.shipping = page.getByTestId('shipping');
    this.orderTotal = page.getByTestId('order-total');
    this.thanks = page.getByRole('heading', { name: /Thank you/ });
    this.orderId = page.getByTestId('order-id');
    this.paid = page.getByTestId('paid');
  }

  async fillDetails(name: string, address: string) {
    await this.page.getByLabel('Full name').fill(name);
    await this.page.getByLabel('Address').fill(address);
  }

  async chooseDelivery(option: 'Standard' | 'Express') {
    await this.page.getByLabel(option).check();
  }

  async checkDelivery() {
    await this.page.getByRole('button', { name: 'Check delivery' }).click();
  }

  async placeOrder() {
    await this.page.getByRole('button', { name: 'Place order' }).click();
  }
}
