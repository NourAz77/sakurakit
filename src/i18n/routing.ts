import { defineRouting } from "next-intl/routing";
import { LANGUAGES } from "@/lib/site";

export const routing = defineRouting({
  locales: LANGUAGES,
  defaultLocale: LANGUAGES[0],
});
