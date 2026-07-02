import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

async function request(app, path) {
  const server = app.listen(0);
  const { port } = server.address();
  try {
    const res = await fetch(`http://localhost:${port}${path}`);
    const body = await res.json();
    return { status: res.status, body };
  } finally {
    server.close();
  }
}

test('returns roles for a known network id', async () => {
  const app = createApp();
  const { status, body } = await request(app, '/api/networks/NET-1001/roles');
  assert.equal(status, 200);
  assert.equal(body.companyName, 'Acme Corporation');
  assert.ok(Array.isArray(body.roles));
  assert.ok(body.roles.length > 0);
});

test('is case-insensitive on network id', async () => {
  const app = createApp();
  const { status, body } = await request(app, '/api/networks/net-1002/roles');
  assert.equal(status, 200);
  assert.equal(body.companyName, 'Globex Industries');
});

test('returns 404 for unknown network id', async () => {
  const app = createApp();
  const { status, body } = await request(app, '/api/networks/NET-9999/roles');
  assert.equal(status, 404);
  assert.match(body.error, /No company found/);
});

test('returns 400 for invalid network id format', async () => {
  const app = createApp();
  const { status, body } = await request(app, '/api/networks/%20bad%20id/roles');
  assert.equal(status, 400);
  assert.match(body.error, /Invalid network ID/);
});
