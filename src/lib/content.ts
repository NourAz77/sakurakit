import { getLocale } from "next-intl/server";
import { loadOptional, withFallback } from "@/i18n/fallback";

const contentFiles = {
  home: () => import("../content/en/home.json"),
};

type ContentFiles = typeof contentFiles;
type ContentMap = { [K in keyof ContentFiles]: Awaited<ReturnType<ContentFiles[K]>>["default"] };

export type HomeContent = ContentMap["home"];

export const getContent = async <K extends keyof ContentMap>(name: K): Promise<ContentMap[K]> => {
  const locale = await getLocale();
  const fallback = (await contentFiles[name]()).default as ContentMap[K];
  return withFallback(fallback, await loadOptional(() => import(`../content/${locale}/${name}.json`)));
};
