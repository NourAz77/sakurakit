import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { sitemapPaths } from "@/lib/site";
import { absoluteUrl, SEO_INDEXING } from "@/lib/siteUrl";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!SEO_INDEXING) return [];

  return sitemapPaths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: {
        languages: Object.fromEntries(routing.locales.map((other) => [other, absoluteUrl(other, path)])),
      },
    })),
  );
};

export default sitemap;
