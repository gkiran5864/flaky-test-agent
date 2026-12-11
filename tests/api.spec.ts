import { test, expect } from '@playwright/test';
import { env } from '../utils/env';

test('lists products', async ({ request }) => {
  const response = await request.get(`${env.apiURL}/api/products`);
  expect(response.status()).toBe(200);
  const products = await response.json();
  expect(products).toHaveLength(6);
  expect(products[0]).toMatchObject({ id: 1, name: 'T-shirt', price: 20 });
});

test('creates an order', async ({ request }) => {
  const response = await request.post(`${env.apiURL}/api/orders`, {
    data: { name: 'Asha Rao', total: 45 },
  });
  expect(response.status()).toBe(201);
  expect((await response.json()).orderId).toMatch(/^QA-\d+$/);
});

test('rejects an order without a name', async ({ request }) => {
  const response = await request.post(`${env.apiURL}/api/orders`, { data: { total: 45 } });
  expect(response.status()).toBe(400);
});

test('unknown route returns 404', async ({ request }) => {
  const response = await request.get(`${env.apiURL}/api/nope`);
  expect(response.status()).toBe(404);
});
