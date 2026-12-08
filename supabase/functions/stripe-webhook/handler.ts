type Store = {
  claim: (id: string, type: string, mode: boolean, hash: string, token: string) => Promise<string>;
  finish: (id: string, token: string, success: boolean) => Promise<void>;
};
const actions: Record<string, string> = {
  'checkout.session.completed': 'Vérifier le paiement puis traiter la demande d’accès.',
  'checkout.session.async_payment_succeeded': 'Paiement différé confirmé : vérifier et traiter la demande d’accès.',
  'customer.subscription.created': 'Vérifier le statut de l’abonnement avant toute attribution.',
  'customer.subscription.updated': 'Vérifier le statut courant et la date de fin dans Stripe.',
  'customer.subscription.deleted': 'Abonnement terminé : vérifier puis retirer manuellement les accès concernés.',
  'customer.subscription.paused': 'Abonnement suspendu : examiner les accès concernés.',
  'customer.subscription.resumed': 'Abonnement repris : vérifier le paiement et les accès.',
  'invoice.paid': 'Facture payée : vérifier le renouvellement et les accès.',
  'invoice.payment_failed': 'Paiement échoué : examiner la relance et le statut courant avant toute décision d’accès.',
  'charge.refunded': 'Remboursement : vérifier le montant, la facture et l’abonnement concernés.',
  'charge.dispute.created': 'Litige : examiner la charge et l’abonnement concernés dans Stripe.',
  'radar.early_fraud_warning.created': 'Alerte fraude : examiner la charge et les accès concernés dans Stripe.',
};
const hex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');

export function createHandler(options: {
  secret: string; livemode: boolean; store: Store;
  notify: (message: string) => Promise<void>; now?: () => number;
}) {
  const json = (status: number, message: string) => Response.json({ status: message }, { status });
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'POST') return json(405, 'method_not_allowed');
    if (!options.secret) return json(503, 'not_configured');
    const signature = request.headers.get('stripe-signature') || '';
    if (signature.length > 4096) return json(400, 'invalid_signature');
    const parts = signature.split(',').map(p => p.trim().split('='));
    const timestamps = parts.filter(([key]) => key === 't');
    if (timestamps.length !== 1 || !/^\d+$/.test(timestamps[0][1] || '')) return json(400, 'invalid_signature');
    const timestamp = Number(timestamps[0][1]);
    if (!Number.isSafeInteger(timestamp)) return json(400, 'invalid_signature');
    if (Math.abs(Math.floor((options.now?.() ?? Date.now()) / 1000) - timestamp) > 300) return json(400, 'expired_signature');
    if (!parts.some(([name, value]) => name === 'v1' && /^[0-9a-f]{64}$/.test(value || ''))) return json(400, 'invalid_signature');
    const chunks: Uint8Array[] = [];
    let length = 0;
    const reader = request.body?.getReader();
    if (!reader) return json(400, 'invalid_body');
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        length += value.byteLength;
        if (length > 1024 * 1024) {
          void reader.cancel().catch(() => undefined);
          return json(413, 'body_too_large');
        }
        chunks.push(value);
      }
    } catch { return json(400, 'invalid_body'); }
    finally { reader.releaseLock(); }
    const raw = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { raw.set(chunk, offset); offset += chunk.byteLength; }
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(options.secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    const prefix = new TextEncoder().encode(`${timestamp}.`);
    const signed = new Uint8Array(prefix.length + raw.length);
    signed.set(prefix); signed.set(raw, prefix.length);
    let verified = false;
    for (const [name, value] of parts) {
      if (name !== 'v1' || !/^[0-9a-f]{64}$/.test(value || '')) continue;
      const bytes = Uint8Array.from(value.match(/../g)!, pair => parseInt(pair, 16));
      if (await crypto.subtle.verify('HMAC', key, bytes, signed)) verified = true;
    }
    if (!verified) return json(400, 'invalid_signature');
    let event;
    try { event = JSON.parse(new TextDecoder().decode(raw)); } catch { return json(400, 'invalid_json'); }
    if (!event || !/^evt_[a-zA-Z0-9_]+$/.test(event.id || '') || typeof event.type !== 'string' || typeof event.livemode !== 'boolean') return json(400, 'invalid_event');
    if (event.livemode !== options.livemode) return json(400, 'wrong_mode');
    if (!Object.hasOwn(actions, event.type)) return json(200, 'ignored');
    const object = event.data?.object;
    if (!object || typeof object.id !== 'string' || !/^[a-zA-Z0-9_]+$/.test(object.id)) return json(400, 'invalid_object');
    if (event.type.startsWith('checkout.session.') && object.payment_status !== 'paid') return json(200, 'awaiting_payment');
    const token = crypto.randomUUID();
    try {
      const hash = hex(await crypto.subtle.digest('SHA-256', raw));
      const result = await options.store.claim(event.id, event.type, event.livemode, hash, token);
      if (result === 'processed') return json(200, 'duplicate');
      if (result !== 'claimed') return json(503, 'retry');
      try {
        await options.notify([
          `t_fx — Stripe ${event.livemode ? 'LIVE' : 'TEST'}`,
          event.type, `Événement : ${event.id}`, `Objet : ${object.id}`,
          actions[event.type],
          'Vérifier le statut courant dans Stripe : les événements peuvent arriver en désordre. Aucune action automatique sur les accès.',
        ].join('\n'));
        await options.store.finish(event.id, token, true);
      } catch {
        await options.store.finish(event.id, token, false).catch(() => undefined);
        return json(503, 'retry');
      }
      return json(200, 'processed');
    } catch { return json(503, 'retry'); }
  };
}
