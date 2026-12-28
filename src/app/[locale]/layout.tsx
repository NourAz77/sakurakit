import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter, Sora } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { ThemeScript } from "@sakurakit/ui/next";
import { CookieBanner, Footer, Header } from "@/components/organisms";
import { SiteTemplate } from "@/components/templates";
import LinkProvider from "@/i18n/LinkProvider";
import { getDirection } from "@/i18n/locales";
import { routing } from "@/i18n/routing";
import { THEME_KEY } from "@/lib/consent";
import { GRADIENTS } from "@/lib/site";
import { SEO_INDEXING, SITE_URL } from "@/lib/siteUrl";
import StoreHydrator from "@/lib/StoreHydrator";
import "../globals.css";

const latin = Inter({ variable: "--font-latin", subsets: ["latin"] });
const display = Sora({ variable: "--font-display", subsets: ["latin"] });
const arabic = IBM_Plex_Sans_Arabic({ variable: "--font-arabic", subsets: ["arabic"], weight: ["400", "500", "600", "700"] });

export const generateStaticParams = () => routing.locales.map((locale) => ({ locale }));

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("metadata");
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: `%s · ${t("title")}` },
    description: t("description"),
    applicationName: t("title"),
    ...(!SEO_INDEXING && { robots: { index: false, follow: false } }),
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION && { google: process.env.GOOGLE_SITE_VERIFICATION }),
      ...(process.env.BING_SITE_VERIFICATION && { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }),
    },
  };
};

const LocaleLayout = async ({ children }: LayoutProps<"/[locale]">) => {
  const locale = await getLocale();
  const { common, contact, cookies, notFound, serverError } = await getMessages();
  const t = await getTranslations("common");

  return (
    <html lang={locale} dir={getDirection(locale)} data-theme="system" data-gradients={GRADIENTS ? undefined : "off"} className={`${latin.variable} ${display.variable} ${arabic.variable} antialiased`} suppressHydrationWarning>
      <head>
        <ThemeScript storageKey={THEME_KEY} />
      </head>
      <body>
        <NextIntlClientProvider messages={{ common, contact, cookies, notFound, serverError }}>
          <LinkProvider>
            <StoreHydrator />
            <SiteTemplate skipLabel={t("skipToContent")} header={<Header />} footer={<Footer />}>
              {children}
            </SiteTemplate>
            <CookieBanner />
          </LinkProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
