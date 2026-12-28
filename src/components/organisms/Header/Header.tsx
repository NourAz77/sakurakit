import { Suspense } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Container, NavMenu } from "sakurakit-ui/next";
import icon from "@/app/icon.svg";
import { CurrentNavMenu, LanguageSwitch, ThemeToggle } from "@/components/molecules";
import { getLanguageName } from "@/i18n/locales";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { navLinks } from "@/lib/site";

const Header = () => {
  const t = useTranslations("header");
  const tMeta = useTranslations("metadata");

  const nav = {
    label: t("menu"),
    items: navLinks.map(({ href, key }) => ({ href, label: t(`nav.${key}`) })),
  };

  const languages = routing.locales.map((code) => ({ code, name: getLanguageName(code) }));

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-surface/85 backdrop-blur-lg">
      <Container className="flex flex-wrap items-center gap-x-6 pt-3 md:py-2">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 font-heading text-lg font-bold text-heading">
          <Image src={icon} alt="" loading="eager" className="size-8" />
          {tMeta("title")}
        </Link>
        <div className="order-last w-full min-w-0 md:order-none md:w-auto md:flex-1">
          <Suspense fallback={<NavMenu {...nav} />}>
            <CurrentNavMenu {...nav} />
          </Suspense>
        </div>
        <div className="ms-auto flex items-center gap-3 text-foreground">
          {languages.length > 1 && (
            <>
              <Suspense fallback={<span aria-hidden className="h-9 w-28" />}>
                <LanguageSwitch label={t("switchLanguage")} languages={languages} />
              </Suspense>
              <span aria-hidden className="h-4 w-px bg-border" />
            </>
          )}
          <ThemeToggle label={t("theme")} />
        </div>
      </Container>
    </header>
  );
};

export default Header;
