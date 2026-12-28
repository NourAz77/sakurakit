import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { PageHeader } from "@/components/molecules";
import { ContactForm } from "@/components/organisms";
import { PageTemplate } from "@/components/templates";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("contact");
  return pageMetadata({ path: "/contact", title: t("title"), description: t("intro") });
};

const ContactPage = async () => {
  const t = await getTranslations("contact");
  const tCommon = await getTranslations("common");
  const tHeader = await getTranslations("header");

  return (
    <PageTemplate>
      <PageHeader
        title={t("title")}
        subtitle={t("intro")}
        breadcrumbs={{ label: tCommon("breadcrumbs"), items: [{ href: "/", label: tHeader("nav.home") }, { label: t("title") }] }}
      />
      <div className="mx-auto max-w-3xl">
        <ContactForm />
      </div>
    </PageTemplate>
  );
};

export default ContactPage;
