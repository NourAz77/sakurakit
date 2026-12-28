import * as rootParams from "next/root-params";
import { notFound } from "next/navigation";
import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { TIME_ZONE } from "@/lib/site";
import fallbackMessages from "../messages/en.json";
import { loadOptional, withFallback } from "./fallback";
import { routing } from "./routing";

export default getRequestConfig(async ({ locale }) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (!hasLocale(routing.locales, paramValue)) notFound();
    locale = paramValue;
  }

  return {
    locale,
    messages: withFallback(fallbackMessages, await loadOptional(() => import(`../messages/${locale}.json`))),
    timeZone: TIME_ZONE,
  };
});
