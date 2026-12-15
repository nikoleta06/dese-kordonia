// Τεστ για το js/api.js: τι επιστρέφει και τι λάθος πετά η κοινή κλήση στο API.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

globalThis.window = globalThis.window || {};
globalThis.location = globalThis.location || { hostname: 'desekordonia.com' };
require(path.join(__dirname, '..', 'js', 'api.js'));
const dkApi = window.dkApi;

const reply = (status, body) => {
  globalThis.fetch = async () => new Response(body === undefined ? null : JSON.stringify(body), {
    status: status,
    headers: { 'Content-Type': 'application/json' }
  });
};

test('επιτυχία: επιστρέφει το JSON', async () => {
  reply(200, { ok: true });
  assert.deepEqual(await dkApi('/api/health'), { ok: true });
});

test('λάθος του server: status και code', async () => {
  reply(409, { error: 'Sign in with the email link', code: 'use_email_link' });
  await assert.rejects(dkApi('/api/auth/google', { method: 'POST', body: {} }), { status: 409, code: 'use_email_link' });
});

test('χωρίς απάντηση: status 0, code network', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch'); };
  await assert.rejects(dkApi('/api/auth/me'), { status: 0, code: 'network' });
});

test('αργεί πολύ: σταματά με code timeout', async () => {
  globalThis.fetch = (url, o) => new Promise((resolve, reject) => {
    o.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
  });
  await assert.rejects(dkApi('/api/auth/me', { timeout: 20 }), { status: 0, code: 'timeout' });
});