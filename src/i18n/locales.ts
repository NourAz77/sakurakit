export type AppLocale = string;

const rtlScripts = ["Arab", "Hebr", "Thaa", "Syrc", "Nkoo", "Adlm", "Rohg"];

export const getDirection = (locale: AppLocale) => (rtlScripts.includes(new Intl.Locale(locale).maximize().script ?? "") ? "rtl" : "ltr");

export const getLanguageName = (locale: AppLocale) => {
  const name = new Intl.DisplayNames([locale], { type: "language" }).of(locale) ?? locale;
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
};

export const getOpenGraphLocale = (locale: AppLocale) => {
  const { language, region } = new Intl.Locale(locale).maximize();
  return `${language}_${region}`;
};
