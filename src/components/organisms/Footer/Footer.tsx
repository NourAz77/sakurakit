import { cacheLife } from "next/cache";
import { getTranslations } from "next-intl/server";
import { Container, EmailLink, Icon } from "@sakurakit/ui/next";
import { Link } from "@/i18n/navigation";
import { CONTACT_EMAIL, footerLinks } from "@/lib/site";

const getCurrentYear = async () => {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
};

const linkClass = "text-band-muted transition-colors hover:text-band-foreground";

const Footer = async () => {
  const t = await getTranslations("footer");
  const tMeta = await getTranslations("metadata");
  const year = await getCurrentYear();

  return (
    <footer className="relative mt-24 overflow-hidden bg-band text-sm text-band-muted">
      <span aria-hidden className="sakura-band-glow pointer-events-none absolute inset-0 opacity-45" />
      <Container className="relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-3">
          <span className="font-heading text-2xl font-bold text-band-foreground">{tMeta("title")}</span>
          <p className="max-w-sm">{t("tagline")}</p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="mb-1 text-sm font-semibold text-band-foreground">{t("help")}</span>
          {footerLinks.map(({ href, key }) => (
            <Link key={href} href={href} className={linkClass}>
              {t(`links.${key}`)}
            </Link>
          ))}
          <span className="mt-2 flex items-center gap-2">
            <Icon name="mail" size={16} className="shrink-0" />
            <EmailLink email={CONTACT_EMAIL} className={linkClass} />
          </span>
        </div>
      </Container>
      <div className="relative border-t border-band-border py-5">
        <Container className="text-xs">{t("rights", { year, name: tMeta("title") })}</Container>
      </div>
    </footer>
  );
};

export default Footer;
