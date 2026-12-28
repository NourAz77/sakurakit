"use client";

import { useTranslations } from "next-intl";
import { Button, EmptyState } from "@sakurakit/ui/next";
import { PageTemplate } from "@/components/templates";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

const ErrorPage = ({ retry }: ErrorPageProps) => {
  const t = useTranslations("serverError");

  return (
    <PageTemplate>
      <EmptyState
        icon="alert"
        title={`${t("title")} — ${t("text")}`}
        action={<Button onClick={() => retry()}>{t("retry")}</Button>}
      />
    </PageTemplate>
  );
};

export default ErrorPage;
