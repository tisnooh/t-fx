import { createHandler } from './handler.ts';

const env = Deno.env;
const rpc = async (name: string, parameters: Record<string, unknown>) => {
  const url = env.get('SUPABASE_URL');
  const key = env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('Storage unavailable');
  const response = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: 'POST', signal: AbortSignal.timeout(10000),
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(parameters),
  });
  if (!response.ok) throw new Error('Storage unavailable');
  return response.json();
};
const mode = env.get('STRIPE_LIVEMODE');
const handler = createHandler({
  secret: env.get('STRIPE_WEBHOOK_SECRET') || '', livemode: mode === 'true',
  store: {
    claim: (id, type, live, hash, token) => rpc('tfx_claim_stripe_event', { event_id: id, event_type: type, live_mode: live, body_hash: hash, claim_token: token }),
    finish: async (id, token, success) => {
      if (await rpc('tfx_finish_stripe_event', { event_id: id, claim_token: token, succeeded: success }) !== true) throw new Error('Claim expired');
    },
  },
  notify: async text => {
    const token = env.get('TELEGRAM_BOT_TOKEN'), chat = env.get('TELEGRAM_CHAT_ID');
    if (!token || !chat) throw new Error('Notification unavailable');
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', signal: AbortSignal.timeout(10000), headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text }),
    });
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Notification unavailable');
  },
});
Deno.serve(request => mode === 'true' || mode === 'false' ? handler(request) : Promise.resolve(Response.json({ status: 'not_configured' }, { status: 503 })));
