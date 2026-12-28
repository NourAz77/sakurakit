"use client";

import { ThemeToggle as Toggle } from "@sakurakit/ui/next";
import { preferencesAllowed, THEME_KEY } from "@/lib/consent";

type ThemeToggleProps = {
  label: string;
};

const ThemeToggle = ({ label }: ThemeToggleProps) => (
  <Toggle label={label} remember={preferencesAllowed} storageKey={THEME_KEY} className="size-7 text-current" />
);

export default ThemeToggle;
