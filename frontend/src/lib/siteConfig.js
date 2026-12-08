const readPublicValue = (name, fallback = "") => process.env[name]?.trim() || fallback;

const portalValue = readPublicValue("REACT_APP_CUSTOMER_PORTAL_URL");
const customerPortalUrl = (() => {
  if (!portalValue) return "";
  try {
    const url = new URL(portalValue);
    return url.protocol === "https:" && url.hostname === "billing.stripe.com" && url.pathname.startsWith("/p/login/") && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
})();

export const siteConfig = {
  customerPortalUrl,
  proPrice: readPublicValue("REACT_APP_PRO_PRICE", "29"),
  proCheckoutUrl: readPublicValue("REACT_APP_PAYMENT_PREMIUM_URL", "https://buy.stripe.com/test_fZu6oGfWle95ekteMk8Zq00"),
  telegramUrl: readPublicValue("REACT_APP_TELEGRAM_PUBLIC_URL", "https://t.me/+BBtjMADd5tc0ZGNk"),
  contactUrl: readPublicValue("REACT_APP_CONTACT_URL", "mailto:tisnoohhh@gmail.com"),
  instagramUrl: readPublicValue("REACT_APP_INSTAGRAM_URL", "https://www.instagram.com/t_fx92"),
  demoUrl: readPublicValue("REACT_APP_DEMO_VIDEO_URL", "/assets/tfx-context-demo.mp4"),
  trustPoints: [
    "Accès après confirmation",
    "Compatible TradingView",
    "Annulation selon les conditions",
  ],
  proFeatures: [
    "Indicateur TradingView privé multi-marchés",
    "Accès Telegram Premium",
    "Lecture SMC/ICT adaptable par actif",
    "Scénarios haussiers et baissiers",
    "Guide d’installation et mises à jour",
    "Support selon les conditions",
  ],
};
