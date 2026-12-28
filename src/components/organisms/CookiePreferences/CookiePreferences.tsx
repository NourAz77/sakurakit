"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Alert, Button, Card, Heading, Text } from "@sakurakit/ui/next";
import { type Consent, saveConsent } from "@/lib/consent";
import { useConsent } from "@/lib/useConsent";

const CookiePreferences = () => {
  const t = useTranslations("cookies");
  const consent = useConsent();
  const [saved, setSaved] = useState(false);

  const choose = (choice: Consent) => {
    saveConsent(choice);
    setSaved(true);
  };

  return (
    <Card as="section" className="flex flex-col gap-4">
      <Heading level={2} size="sm">
        {t("preferencesTitle")}
      </Heading>
      <Text size="sm" tone="muted">
        {t("current")}{" "}
        <span className="font-semibold text-foreground">
          {consent === "all" ? t("choiceAll") : consent === "essential" ? t("choiceEssential") : t("choiceNone")}
        </span>
      </Text>
      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => choose("essential")}>
          {t("essentialOnly")}
        </Button>
        <Button onClick={() => choose("all")}>{t("acceptAll")}</Button>
      </div>
      <div aria-live="polite">{saved && <Alert tone="success">{t("saved")}</Alert>}</div>
    </Card>
  );
};

export default CookiePreferences;
