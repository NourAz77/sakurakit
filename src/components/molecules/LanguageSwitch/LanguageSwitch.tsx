"use client";

import { useLocale } from "next-intl";
import { Icon, Select } from "@sakurakit/ui/next";
import { getPathname, usePathname } from "@/i18n/navigation";

type LanguageSwitchProps = {
  label: string;
  languages: { code: string; name: string }[];
};

const LanguageSwitch = ({ label, languages }: LanguageSwitchProps) => {
  const pathname = usePathname();
  const current = useLocale();

  if (languages.length < 2) return null;

  const change = (locale: string) => {
    const { search, hash } = window.location;
    window.location.assign(`${getPathname({ href: pathname, locale })}${search}${hash}`);
  };

  return (
    <div className="relative">
      <Icon name="globe" size={16} className="pointer-events-none absolute start-2.5 top-1/2 -translate-y-1/2 opacity-70" />
      <Select
        aria-label={label}
        value={current}
        onChange={(event) => change(event.target.value)}
        className="h-9 w-auto cursor-pointer ps-8 pe-2 text-sm font-medium"
      >
        {languages.map(({ code, name }) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </Select>
    </div>
  );
};

export default LanguageSwitch;
