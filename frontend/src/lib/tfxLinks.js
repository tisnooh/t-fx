const configuredUrl = (value, fallback) => {
  const url = value?.trim();
  return url && url !== "#" ? url : fallback;
};

export const TELEGRAM_PUBLIC_URL = configuredUrl(process.env.REACT_APP_TELEGRAM_PUBLIC_URL, "#contact");
export const PAYMENT_BETA_URL = configuredUrl(process.env.REACT_APP_PAYMENT_BETA_URL, "#pricing");
export const PAYMENT_PREMIUM_URL = configuredUrl(process.env.REACT_APP_PAYMENT_PREMIUM_URL, "#pricing");
export const CONTACT_URL = configuredUrl(process.env.REACT_APP_CONTACT_URL, "#contact");
