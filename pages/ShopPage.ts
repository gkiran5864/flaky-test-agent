import type { Page, Locator } from '@playwright/test';

export class ShopPage {
  readonly products: Locator;
  readonly count: Locator;    // items in the cart (header)
  readonly total: Locator;    // cart total (header)

  constructor(readonly page: Page) {
    this.products = page.getByRole('list', { name: 'Products' }).getByRole('listitem');
    this.count = page.getByTestId('count');
    this.total = page.getByTestId('total');
  }

  addButton(product: string) {
    return this.page.getByRole('button', { name: `Add ${product}` });
  }

  // Only exists once the product is in the cart
  quantity(product: string) {
    return this.page.getByTestId(`qty-${product}`);
  }

  async increase(product: string, times = 1) {
    for (let i = 0; i < times; i++)
      await this.page.getByRole('button', { name: `Increase ${product}` }).click();
  }

  async decrease(product: string, times = 1) {
    for (let i = 0; i < times; i++)
      await this.page.getByRole('button', { name: `Decrease ${product}` }).click();
  }

  // Clicks "Add to cart", then + until the quantity is reached
  async add(product: string, quantity = 1) {
    await this.addButton(product).click();
    await this.increase(product, quantity - 1);
  }

  async openCart() {
    await this.page.getByRole('link', { name: /Cart/ }).click();
  }
}
