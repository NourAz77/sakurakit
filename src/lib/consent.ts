import { SITE_KEY } from "./site";

export type Consent = "all" | "essential";

export const CONSENT_COOKIE = `${SITE_KEY}_consent`;
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const THEME_KEY = "theme";

const MAX_AGE_S = 180 * 24 * 60 * 60;
const CHANGE_EVENT = `${SITE_KEY}:consent`;

export const parseConsent = (value: string | undefined): Consent | null =>
  value === "all" || value === "essential" ? value : null;

export const readConsent = (): Consent | null => {
  const entry = document.cookie.split("; ").find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`));
  return parseConsent(entry?.slice(CONSENT_COOKIE.length + 1));
};

export const preferencesAllowed = () => readConsent() === "all";

export const saveConsent = (consent: Consent) => {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${consent}; Max-Age=${MAX_AGE_S}; Path=/; SameSite=Lax${secure}`;
  if (consent === "essential") {
    document.cookie = `${LOCALE_COOKIE}=; Max-Age=0; Path=/`;
    try {
      localStorage.removeItem(THEME_KEY);
    } catch {}
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const subscribeConsent = (callback: () => void) => {
  window.addEventListener(CHANGE_EVENT, callback);
  return () => window.removeEventListener(CHANGE_EVENT, callback);
};
