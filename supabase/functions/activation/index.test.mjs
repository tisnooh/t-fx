import assert from 'node:assert/strict';
import { test, afterEach, mock } from 'node:test';

let handler;
const secrets = new Map();
globalThis.Deno = { env: { get: key => secrets.get(key) }, serve: callback => { handler = callback; } };
await import('./index.ts');
afterEach(() => { secrets.clear(); mock.restoreAll(); });
const request = body => new Request('https://test.invalid/activation', {
  method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
});
const valid = { tradingview_username: 'example', email: 'client@example.com' };
function configure() { secrets.set('TELEGRAM_BOT_TOKEN', 'test'); secrets.set('TELEGRAM_CHAT_ID', 'test'); }

test('rejects malformed, null and oversized payloads', async () => {
  assert.equal((await handler(new Request('https://test.invalid', { method: 'POST', body: '{' }))).status, 400);
  for (const body of [null, [], { ...valid, tradingview_username: '  ' }, { ...valid, tradingview_username: 'x'.repeat(101) }, { ...valid, telegram_username: 123 }, { ...valid, email: 'invalid' }]) {
    assert.equal((await handler(request(body))).status, 422);
  }
});
test('missing configuration never claims successful delivery', async () => {
  assert.equal((await handler(request(valid))).status, 503);
});
test('checks Telegram delivery and normalizes submitted values', async () => {
  configure();
  const fetchMock = mock.method(globalThis, 'fetch', async (_url, options) => {
    assert.match(JSON.parse(options.body).text, /TradingView : example\n/);
    return Response.json({ ok: true });
  });
  const response = await handler(request({ ...valid, tradingview_username: ' example ' }));
  assert.equal(response.status, 202);
  assert.equal((await response.json()).telegram_sent, true);
  assert.equal(fetchMock.mock.callCount(), 1);
});
test('Telegram rejection is reported even with HTTP 200', async () => {
  configure();
  mock.method(globalThis, 'fetch', async () => Response.json({ ok: false }));
  assert.equal((await handler(request(valid))).status, 502);
});
test('network failure is reported without exposing secrets', async () => {
  configure();
  mock.method(globalThis, 'fetch', async () => { throw new Error('test-token'); });
  const response = await handler(request(valid));
  assert.equal(response.status, 502);
  assert.equal((await response.text()).includes('test-token'), false);
});
test('supports preflight and refuses unsupported methods', async () => {
  assert.equal((await handler(new Request('https://test.invalid', { method: 'OPTIONS' }))).status, 200);
  assert.equal((await handler(new Request('https://test.invalid'))).status, 405);
});
