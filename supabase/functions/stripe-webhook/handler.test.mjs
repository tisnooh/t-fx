import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHandler } from './handler.ts';

const now = 1800000000000, time = now / 1000, secret = 'fixture-webhook-secret';
const event = { id: 'evt_fixture', type: 'invoice.paid', livemode: false, data: { object: { id: 'in_fixture' } } };
async function request(payload = event, timestamp = time, signedBody) {
  const body = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${timestamp}.${signedBody ?? body}`));
  const hex = [...new Uint8Array(signature)].map(x => x.toString(16).padStart(2, '0')).join('');
  return new Request('https://test.invalid/webhook', { method: 'POST', body, headers: { 'stripe-signature': `t=${timestamp},v1=${hex}` } });
}
function fixture() {
  const states = new Map(); let notifications = 0, fail = false, finishFail = false;
  const store = {
    async claim(id, _type, _mode, hash, token) {
      const state = states.get(id);
      if (state?.hash && state.hash !== hash) return 'conflict';
      if (state?.processed) return 'processed';
      if (state?.token) return 'busy';
      states.set(id, { hash, token }); return 'claimed';
    },
    async finish(id, token, success) {
      if (finishFail) throw Error('DB unavailable');
      assert.equal(states.get(id).token, token);
      states.set(id, { hash: states.get(id).hash, processed: success });
    },
  };
  const handler = createHandler({ secret, livemode: false, store, now: () => now, notify: async () => { if (fail) throw Error('Telegram unavailable'); notifications++; } });
  return { handler, states, get notifications() { return notifications; }, set fail(value) { fail = value; }, set finishFail(value) { finishFail = value; } };
}
test('requires a valid signature over the exact raw body and rejects stale/future timestamps', async () => {
  const f = fixture();
  assert.equal((await f.handler(new Request('https://test.invalid', { method: 'POST', body: '{}' }))).status, 400);
  assert.equal((await f.handler(await request(event, time, JSON.stringify(event) + ' '))).status, 400);
  for (const t of [time - 301, time + 301]) assert.equal((await f.handler(await request(event, t))).status, 400);
  assert.equal(f.notifications, 0); assert.equal(f.states.size, 0);
});
test('processed delivery suppresses duplicate replay through the store contract', async () => {
  const f = fixture();
  assert.equal((await f.handler(await request())).status, 200);
  const duplicate = await f.handler(await request());
  assert.equal((await duplicate.json()).status, 'duplicate');
  assert.equal(f.notifications, 1);
});
test('notification failure returns retry and allows another delivery', async () => {
  const f = fixture(); f.fail = true;
  assert.equal((await f.handler(await request())).status, 503);
  f.fail = false;
  assert.equal((await f.handler(await request())).status, 200);
  assert.equal(f.notifications, 1);
});
test('storage failure after notification does not falsely acknowledge processing', async () => {
  const f = fixture(); f.finishFail = true;
  assert.equal((await f.handler(await request())).status, 503);
});
test('wrong mode, unpaid checkout and unsupported events never notify', async () => {
  const f = fixture();
  assert.equal((await f.handler(await request({ ...event, livemode: true }))).status, 400);
  const unpaid = { ...event, type: 'checkout.session.completed', data: { object: { id: 'cs_fixture', payment_status: 'unpaid' } } };
  assert.equal((await f.handler(await request(unpaid))).status, 200);
  assert.equal((await f.handler(await request({ ...event, type: 'invoice.created' }))).status, 200);
  assert.equal(f.notifications, 0);
});
test('a concurrent claim is retried rather than acknowledged or delivered twice', async () => {
  const handler = createHandler({ secret, livemode: false, now: () => now, store: { claim: async () => 'busy', finish: async () => assert.fail() }, notify: async () => assert.fail() });
  assert.equal((await handler(await request())).status, 503);
});

test('unsigned and stale requests are rejected without consuming their bodies', async () => {
  for (const signature of [undefined, `t=${time - 301},v1=${'0'.repeat(64)}`, `t=${time},v1=invalid`]) {
    let reads = 0;
    const body = new ReadableStream({ pull(controller) { reads++; controller.enqueue(new Uint8Array(10)); } }, { highWaterMark: 0 });
    const headers = signature ? { 'stripe-signature': signature } : {};
    const req = new Request('https://test.invalid', { method: 'POST', body, duplex: 'half', headers });
    assert.equal((await fixture().handler(req)).status, 400);
    assert.equal(reads, 0);
    assert.equal(req.bodyUsed, false);
    await req.body.cancel();
  }
});

test('chunked oversized bodies are bounded and the source is cancelled', async () => {
  let reads = 0, cancelled = false;
  const body = new ReadableStream({
    pull(controller) { reads++; controller.enqueue(new Uint8Array(600 * 1024)); },
    cancel() { cancelled = true; },
  }, { highWaterMark: 0 });
  const req = new Request('https://test.invalid', {
    method: 'POST', body, duplex: 'half',
    headers: { 'stripe-signature': `t=${time},v1=${'0'.repeat(64)}` },
  });
  assert.equal((await fixture().handler(req)).status, 413);
  assert.equal(reads, 2);
  assert.equal(cancelled, true);
});
