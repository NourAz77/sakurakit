"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Container } from "@sakurakit/ui/next";
import { Link, usePathname } from "@/i18n/navigation";
import { saveConsent } from "@/lib/consent";
import { useConsent } from "@/lib/useConsent";

const CookieBanner = () => {
  const t = useTranslations("cookies");
  const consent = useConsent();
  const pathname = usePathname();
  const [landingPath] = useState(pathname);

  useEffect(() => {
    if (consent === null && pathname !== landingPath) saveConsent("essential");
  }, [consent, pathname, landingPath]);

  if (consent !== null) return null;

  return (
    <section
      aria-label={t("bannerTitle")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface shadow-lift print:hidden"
    >
      <Container className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1 text-sm">
          <p className="font-semibold text-heading">{t("bannerTitle")}</p>
          <p className="text-muted-foreground">
            {t.rich("bannerText", {
              link: (chunks) => (
                <Link href="/cookies" className="font-semibold text-primary-hover underline hover:text-primary">
                  {chunks}
                </Link>
              ),
            })}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button variant="secondary" onClick={() => saveConsent("essential")}>
            {t("essentialOnly")}
          </Button>
          <Button onClick={() => saveConsent("all")}>{t("acceptAll")}</Button>
        </div>
      </Container>
    </section>
  );
};

export default CookieBanner;
