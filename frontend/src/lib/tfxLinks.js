const configuredUrl = (value, fallback) => {
  const url = value?.trim();
  return url && url !== "#" ? url : fallback;
};

export const TELEGRAM_PUBLIC_URL = configuredUrl(process.env.REACT_APP_TELEGRAM_PUBLIC_URL, "https://t.me/+BBtjMADd5tc0ZGNk");
export const PAYMENT_BETA_URL = configuredUrl(process.env.REACT_APP_PAYMENT_BETA_URL, "#pricing");
export const PAYMENT_PREMIUM_URL = configuredUrl(process.env.REACT_APP_PAYMENT_PREMIUM_URL, "https://buy.stripe.com/test_fZu6oGfWle95ekteMk8Zq00");
export const CONTACT_URL = configuredUrl(process.env.REACT_APP_CONTACT_URL, "mailto:tisnoohhh@gmail.com");
export const INSTAGRAM_URL = configuredUrl(process.env.REACT_APP_INSTAGRAM_URL, "https://www.instagram.com/t_fx92");
