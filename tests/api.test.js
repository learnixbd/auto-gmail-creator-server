const test = require('node:test');
const assert = require('node:assert/strict');
const { parseProxy } = require('../src/browser');
const { app } = require('../src/server');

test('parseProxy extracts server and credentials', () => {
  const res = parseProxy('http://user1:pass1@127.0.0.1:8080');
  assert.deepEqual(res, {
    server: 'http://127.0.0.1:8080',
    username: 'user1',
    password: 'pass1'
  });
});

test('POST /api/create validates username and password', async () => {
  const server = app.listen(0);
  const port = server.address().port;
  try {
    const res = await fetch(`http://127.0.0.1:${port}/api/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'testuser', password: '123' })
    });
    assert.equal(res.status, 400);
  } finally {
    server.close();
  }
});
