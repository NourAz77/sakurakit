import type { AppLocale } from "@/i18n/locales";

export const SITE_KEY = "app";

export const LANGUAGES: [AppLocale, ...AppLocale[]] = ["en", "fr", "ar", "ja", "zh"];

export const GRADIENTS: boolean = true;

export const TIME_ZONE = "Africa/Tunis";

export const CONTACT_EMAIL = "contact@example.com";

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/contact", key: "contact" },
] as const;

export const footerLinks = [
  { href: "/contact", key: "contact" },
  { href: "/cookies", key: "cookies" },
] as const;

export const privatePaths: string[] = [];

export const sitemapPaths = ["", "/contact", "/cookies"];
