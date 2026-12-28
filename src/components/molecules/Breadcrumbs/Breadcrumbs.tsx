import type { ComponentProps } from "react";
import { useLocale } from "next-intl";
import { Breadcrumbs as BreadcrumbList } from "@sakurakit/ui/next";
import { JsonLd } from "@/components/atoms";
import { absoluteUrl } from "@/lib/siteUrl";

const Breadcrumbs = ({ label, items }: ComponentProps<typeof BreadcrumbList>) => {
  const locale = useLocale();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.label,
            ...(item.href && { item: absoluteUrl(locale, item.href === "/" ? "" : item.href) }),
          })),
        }}
      />
      <BreadcrumbList label={label} items={items} />
    </>
  );
};

export default Breadcrumbs;
