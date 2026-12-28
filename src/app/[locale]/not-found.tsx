import { useTranslations } from "next-intl";
import { EmptyState, LinkButton } from "@sakurakit/ui/next";
import { PageTemplate } from "@/components/templates";

const NotFound = () => {
  const t = useTranslations("notFound");

  return (
    <PageTemplate>
      <EmptyState
        icon="alert"
        title={`${t("title")} — ${t("text")}`}
        action={<LinkButton href="/">{t("home")}</LinkButton>}
      />
    </PageTemplate>
  );
};

export default NotFound;
