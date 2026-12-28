export const SITE_URL = process.env.SITE_URL || process.env.APP_ORIGIN || "http://localhost:3000";

export const SEO_INDEXING = process.env.SEO_INDEXING !== "false";

export const absoluteUrl = (locale: string, path = "") => `${SITE_URL}/${locale}${path}`;
