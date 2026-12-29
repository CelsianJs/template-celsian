// `app.inject()` calls the built app in this process: no server, no port.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { test } from 'node:test';
import { app } from '../dist/app.js';

test('GET / is a page', async () => {
  const response = await app.inject({ url: '/' });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/html/);
});

test('GET /hello/:name greets by name', async () => {
  const response = await app.inject({ url: '/hello/Ada' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: 'Hello, Ada!' });
});

test('GET /health says ok', async () => {
  const response = await app.inject({ url: '/health' });
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('POST /echo sends the body back and refuses broken JSON', async () => {
  const good = await app.inject({ method: 'POST', url: '/echo', payload: { name: 'Ada' } });
  assert.deepEqual(await good.json(), { youSent: { name: 'Ada' } });

  const headers = { 'content-type': 'application/json' };
  const broken = await app.inject({ method: 'POST', url: '/echo', headers, payload: '{' });
  assert.equal(broken.status, 400);
});

test('an unknown route is a 404 in JSON', async () => {
  const response = await app.inject({ url: '/nope' });
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type'), /^application\/json/);
});

test('npm start serves the app', async (t) => {
  const server = spawn(process.execPath, ['dist/index.js'], { env: { ...process.env, PORT: '0' } });
  t.after(() => server.kill());
  const [line] = await once(server.stdout, 'data');
  const [url] = String(line).match(/http:\/\/\S+/);
  assert.equal((await fetch(`${url}/health`)).status, 200);
});
