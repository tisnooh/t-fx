const CONSENT_KEY = "tfx-cookie-choice";

export function trackEvent(name, details = {}) {
  try {
    if (localStorage.getItem(CONSENT_KEY) !== "accepted") return;
  } catch {
    return;
  }
  const event = { name, details, timestamp: new Date().toISOString() };
  window.dispatchEvent(new CustomEvent("tfx:analytics", { detail: event }));
  if (process.env.NODE_ENV === "development") console.info("[t_fx analytics]", event);
}
