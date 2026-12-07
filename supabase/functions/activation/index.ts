// Supabase Edge Function: receives the t_fx Pro activation form and
// forwards a notification to Telegram so Koffi can grant invite-only
// access to the TradingView indicator.
//
// Deploy:
//   supabase functions deploy activation --no-verify-jwt
// Secrets:
//   supabase secrets set TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=...

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function isValidEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: CORS_HEADERS });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body" }), {
      status: 400,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      status: 422, headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  const tradingviewUsername = typeof payload.tradingview_username === "string"
    ? payload.tradingview_username.trim()
    : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : payload.email;
  const telegramUsername = typeof payload.telegram_username === "string"
    ? payload.telegram_username.trim()
    : "";

  if (!tradingviewUsername || tradingviewUsername.length > 100 || !isValidEmail(email) || email.length > 254 || telegramUsername.length > 100 || (payload.telegram_username != null && typeof payload.telegram_username !== "string")) {
    return new Response(
      JSON.stringify({ error: "tradingview_username and a valid email are required" }),
      { status: 422, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
    );
  }

  const botToken = Deno.env.get("TELEGRAM_BOT_TOKEN");
  const chatId = Deno.env.get("TELEGRAM_CHAT_ID");

  if (!botToken || !chatId) {
    console.warn("Telegram notification is not configured");
    return new Response(JSON.stringify({ error: "Activation indisponible. Contactez le support." }), {
      status: 503,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
    });
  }

  const text = [
    "🔔 Nouvelle activation t_fx Pro",
    "",
    `TradingView : ${tradingviewUsername}`,
    `Email : ${email}`,
    `Telegram : ${telegramUsername || "non renseigné"}`,
  ].join("\n");

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        signal: AbortSignal.timeout(10000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      },
    );
    if (!telegramResponse.ok || (await telegramResponse.json())?.ok !== true) {
      throw new Error("Notification delivery failed");
    }
  } catch {
    console.error("Failed to send Telegram notification");
    return new Response(
      JSON.stringify({ error: "Notification Telegram indisponible. Réessayez ou contactez le support." }),
      { status: 502, headers: { ...CORS_HEADERS, "Content-Type": "application/json" } },
    );
  }

  return new Response(JSON.stringify({ status: "sent", telegram_sent: true }), {
    status: 202,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
  });
});
