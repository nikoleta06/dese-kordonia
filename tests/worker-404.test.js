// Τεστ για το worker/index.mjs: το 404 φεύγει χωρίς cache, οτιδήποτε άλλο περνά όπως είναι.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const load = async () => (await import(pathToFileURL(path.join(__dirname, '..', 'worker', 'index.mjs')).href)).default;
const envWith = (res) => ({ ASSETS: { fetch: async () => res } });

test('404: Cache-Control no-store, τα υπόλοιπα headers μένουν', async () => {
  const worker = await load();
  const notFound = new Response('<h1>404</h1>', {
    status: 404,
    headers: { 'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Type': 'text/html' }
  });
  const res = await worker.fetch(new Request('https://desekordonia.com/js/new.js'), envWith(notFound));
  assert.equal(res.status, 404);
  assert.equal(res.headers.get('Cache-Control'), 'no-store');
  assert.equal(res.headers.get('Content-Type'), 'text/html');
});

test('όχι 404: η απάντηση περνά όπως είναι', async () => {
  const worker = await load();
  const original = new Response('ok', { status: 200, headers: { 'Cache-Control': 'public, max-age=60' } });
  const res = await worker.fetch(new Request('https://desekordonia.com/x'), envWith(original));
  assert.equal(res, original);
});