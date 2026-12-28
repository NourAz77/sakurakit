"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Alert, Button, Card, FormField, Input, Textarea } from "@sakurakit/ui/next";
import { browserApi } from "@/lib/api/browser";
import { ApiError } from "@/lib/api/http";
import { CONTACT_LIMITS, type ContactErrorKey, contactSchema, type ContactValues } from "@/lib/forms/contact";

type Status = "idle" | "sent" | "error" | "rateLimited";

const ContactForm = () => {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const errorOf = (field: keyof ContactValues) => {
    const key = errors[field]?.message as ContactErrorKey | undefined;
    return key ? t(`errors.${key}`) : undefined;
  };

  const fieldProps = (field: keyof ContactValues) => ({
    id: field,
    invalid: Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-message` : undefined,
    placeholder: t(`placeholders.${field}`),
    ...register(field),
  });

  const onSubmit = async (values: ContactValues) => {
    setStatus("idle");
    try {
      await browserApi("/contact", { method: "POST", body: JSON.stringify(values) });
      setStatus("sent");
      reset();
    } catch (error) {
      setStatus(error instanceof ApiError && error.status === 429 ? "rateLimited" : "error");
    }
  };

  return (
    <Card as="section" className="flex flex-col gap-5">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label={t("fields.name")} htmlFor="name" required error={errorOf("name")}>
            <Input autoComplete="name" maxLength={CONTACT_LIMITS.name} {...fieldProps("name")} />
          </FormField>
          <FormField label={t("fields.email")} htmlFor="email" required error={errorOf("email")}>
            <Input type="email" autoComplete="email" dir="ltr" {...fieldProps("email")} />
          </FormField>
        </div>
        <FormField label={t("fields.subject")} htmlFor="subject" required error={errorOf("subject")}>
          <Input maxLength={CONTACT_LIMITS.subject} {...fieldProps("subject")} />
        </FormField>
        <FormField label={t("fields.message")} htmlFor="message" required error={errorOf("message")}>
          <Textarea maxLength={CONTACT_LIMITS.message} {...fieldProps("message")} />
        </FormField>
        <div className="flex justify-end">
          <Button type="submit" loading={isSubmitting}>
            {t("submit")}
          </Button>
        </div>
      </form>
      <div aria-live="polite">
        {status === "sent" && <Alert tone="success">{t("sent")}</Alert>}
        {status === "error" && <Alert tone="danger">{t("failed")}</Alert>}
        {status === "rateLimited" && <Alert tone="warning">{t("rateLimited")}</Alert>}
      </div>
    </Card>
  );
};

export default ContactForm;
