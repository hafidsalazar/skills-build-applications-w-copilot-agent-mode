import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app';

test('GET /api/users returns an array', async () => {
  const { app } = createApp();
  const server = app.listen(0);

  await new Promise<void>((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });

  try {
    const address = server.address();
    assert(address && typeof address !== 'string');

    const response = await fetch(`http://127.0.0.1:${address.port}/api/users`);
    assert.equal(response.status, 200);

    const body = await response.json();
    assert.ok(Array.isArray(body));
  } finally {
    await new Promise<void>((resolve, reject) => server.close((error) => (error ? reject(error) : resolve())));
  }
});
