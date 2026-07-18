const readPublicValue = (name, fallback = "") => process.env[name]?.trim() || fallback;

export const siteConfig = {
  proPrice: readPublicValue("REACT_APP_PRO_PRICE", "29"),
  proCheckoutUrl: readPublicValue("REACT_APP_PAYMENT_PREMIUM_URL", "/contact?intent=pro"),
  telegramUrl: readPublicValue("REACT_APP_TELEGRAM_PUBLIC_URL", "/contact?intent=free"),
  contactUrl: readPublicValue("REACT_APP_CONTACT_URL", "/contact"),
  demoUrl: readPublicValue("REACT_APP_DEMO_VIDEO_URL", "/indicator?demo=video"),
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
