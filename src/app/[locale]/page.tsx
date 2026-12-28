import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { JsonLd } from "@/components/atoms";
import { DocNav } from "@/components/molecules";
import { ComponentShowcase, FeatureGuide, HomeHero, ThemeGuide } from "@/components/organisms";
import { DocsTemplate } from "@/components/templates";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/siteUrl";

export const generateMetadata = async (): Promise<Metadata> => pageMetadata({ path: "" });

const HomePage = async () => {
  const { hero, sidebar, sections, guides } = await getContent("home");
  const locale = await getLocale();
  const t = await getTranslations("metadata");

  const linksOf = (group: Record<string, { title: string }>) => Object.entries(group).map(([id, { title }]) => ({ id, title }));

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: t("title"), url: absoluteUrl(locale), inLanguage: locale }} />
      <HomeHero content={hero} sections={sections} />
      <DocsTemplate
        sidebar={
          <DocNav
            label={sidebar.label}
            groups={[
              { title: sidebar.components, links: linksOf(sections) },
              { title: sidebar.guides, links: [...linksOf(guides.sections), { id: "theming", title: guides.theming.title }] },
            ]}
          />
        }
      >
        <ComponentShowcase codeLabel={sidebar.copy} sections={sections} />
        <FeatureGuide content={guides} codeLabel={sidebar.copy} filesLabel={sidebar.files} />
        <ThemeGuide id="theming" content={guides.theming} codeLabel={sidebar.copy} />
      </DocsTemplate>
    </>
  );
};

export default HomePage;
