import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { privatePaths } from "@/lib/site";
import { SEO_INDEXING, SITE_URL } from "@/lib/siteUrl";

const robots = (): MetadataRoute.Robots =>
  SEO_INDEXING
    ? {
        rules: {
          userAgent: "*",
          allow: "/",
          disallow: ["/api/", ...routing.locales.flatMap((locale) => privatePaths.map((path) => `/${locale}${path}`))],
        },
        sitemap: `${SITE_URL}/sitemap.xml`,
      }
    : { rules: { userAgent: "*", disallow: "/" } };

export default robots;
