import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getOpenGraphLocale } from "@/i18n/locales";
import { routing } from "@/i18n/routing";

type PageMetadataInput = {
  path: string;
  title?: string;
  description?: string;
};

export const pageMetadata = async ({ path, title, description }: PageMetadataInput): Promise<Metadata> => {
  const locale = await getLocale();
  const t = await getTranslations("metadata");
  const url = `/${locale}${path}`;
  const shared = { title: title ?? t("title"), description: description ?? t("description") };
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: t("title") };

  return {
    ...(title && { title }),
    ...(description && { description }),
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map((other) => [other, `/${other}${path}`])),
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: t("title"),
      locale: getOpenGraphLocale(locale),
      alternateLocale: routing.locales.filter((other) => other !== locale).map(getOpenGraphLocale),
      images: [image],
      ...shared,
    },
    twitter: { card: "summary_large_image", images: [image.url], ...shared },
  };
};

export const noIndex: Metadata["robots"] = { index: false, follow: true };
