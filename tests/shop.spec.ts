import { test, expect } from '../fixtures/test';

test('shows six products', { tag: '@smoke' }, async ({ shopPage }) => {
  await expect(shopPage.products).toHaveCount(6);
});

test('products start with Add to cart and no quantity', async ({ shopPage }) => {
  await expect(shopPage.products).toHaveCount(6);
  await expect(shopPage.addButton('T-shirt')).toBeVisible();
  await expect(shopPage.quantity('T-shirt')).toHaveCount(0);
  await expect(shopPage.count).toHaveText('0');
});

test('adding a product shows quantity 1', async ({ shopPage }) => {
  await shopPage.add('T-shirt');
  await expect(shopPage.quantity('T-shirt')).toHaveText('1');
  await expect(shopPage.addButton('T-shirt')).toHaveCount(0);
  await expect(shopPage.count).toHaveText('1');
});

test('plus and minus change the quantity', async ({ shopPage }) => {
  await shopPage.add('T-shirt');
  await shopPage.increase('T-shirt', 2);
  await expect(shopPage.quantity('T-shirt')).toHaveText('3');
  await shopPage.decrease('T-shirt');
  await expect(shopPage.quantity('T-shirt')).toHaveText('2');
  await expect(shopPage.total).toHaveText('40');
});

test('minus at one removes the item', async ({ shopPage }) => {
  await shopPage.add('Hoodie');
  await shopPage.decrease('Hoodie');
  await expect(shopPage.addButton('Hoodie')).toBeVisible();
  await expect(shopPage.count).toHaveText('0');
});

test('adds two T-shirts to the cart', async ({ shopPage }) => {
  await shopPage.add('T-shirt', 2);
  await expect(shopPage.count).toHaveText('2');
  await expect(shopPage.total).toHaveText('40');
});
