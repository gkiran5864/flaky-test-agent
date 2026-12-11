// A tiny web server for the demo shop. No extra packages needed.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const products = [
  { id: 1, name: 'T-shirt', price: 20, icon: '👕' },
  { id: 2, name: 'Mug', price: 12, icon: '☕' },
  { id: 3, name: 'Sticker', price: 3, icon: '⭐' },
  { id: 4, name: 'Hoodie', price: 50, icon: '🧥' },
  { id: 5, name: 'Cap', price: 15, icon: '🧢' },
  { id: 6, name: 'Notebook', price: 8, icon: '📓' },
];
let nextOrder = 1001;

createServer(async (req, res) => {
  const send = (status, type, body) => {
    res.writeHead(status, { 'content-type': type });
    res.end(body);
  };
  const path = req.url.split('?')[0];
  if (path === '/api/products')
    return send(200, 'application/json', JSON.stringify(products));
  if (path === '/api/shipping') {
    // Simulated environment problem: fails about 1 time in 3
    return Math.random() < 0.35
      ? send(503, 'application/json', '{"error":"unavailable"}')
      : send(200, 'application/json', '{"days":3}');
  }
  if (path === '/api/orders' && req.method === 'POST') {
    let body = '';
    for await (const chunk of req) body += chunk;
    let order;
    try { order = JSON.parse(body); } catch { order = null; }
    if (!order || !order.name || typeof order.total !== 'number')
      return send(400, 'application/json', '{"error":"bad order"}');
    return send(201, 'application/json', JSON.stringify({ orderId: `QA-${nextOrder++}` }));
  }
  if (path === '/') {
    const html = await readFile(new URL('./index.html', import.meta.url));
    return send(200, 'text/html; charset=utf-8', html);
  }
  send(404, 'text/plain', 'Not found');
}).listen(3000, () => console.log('QA Shop on http://localhost:3000'));
