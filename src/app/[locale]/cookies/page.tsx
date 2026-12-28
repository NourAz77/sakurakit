import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Card, Text } from "@sakurakit/ui/next";
import { PageHeader } from "@/components/molecules";
import { CookiePreferences } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { pageMetadata } from "@/lib/seo";

type CookieRow = { name: string; purpose: string; duration: string; kind: string };

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("cookies");
  return pageMetadata({ path: "/cookies", title: t("title"), description: t("intro") });
};

const CookiesPage = async () => {
  const t = await getTranslations("cookies");
  const tCommon = await getTranslations("common");
  const tHeader = await getTranslations("header");
  const rows = t.raw("rows") as CookieRow[];

  return (
    <PageTemplate>
      <PageHeader
        title={t("title")}
        subtitle={t("intro")}
        breadcrumbs={{ label: tCommon("breadcrumbs"), items: [{ href: "/", label: tHeader("nav.home") }, { label: t("title") }] }}
      />
      <div className="flex flex-col gap-6">
        <Card as="section" className="relative overflow-x-auto p-0">
          <table className="w-full min-w-[40rem] text-sm">
            <thead className="bg-muted text-heading">
              <tr>
                <th scope="col" className="px-4 py-3 text-start">{t("columns.name")}</th>
                <th scope="col" className="px-4 py-3 text-start">{t("columns.purpose")}</th>
                <th scope="col" className="px-4 py-3 text-start">{t("columns.duration")}</th>
                <th scope="col" className="px-4 py-3 text-start">{t("columns.kind")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {rows.map((row) => (
                <tr key={row.name}>
                  <td className="px-4 py-3 font-semibold text-heading">
                    <bdi dir="ltr">{row.name}</bdi>
                  </td>
                  <td className="px-4 py-3">{row.purpose}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{row.duration}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{row.kind}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Text tone="muted">{t("noTracking")}</Text>
        <CookiePreferences />
      </div>
    </PageTemplate>
  );
};

export default CookiesPage;
