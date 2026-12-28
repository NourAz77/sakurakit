"use client";

import { useEffect } from "react";
import { Icon } from "./components/atoms";
import { cn } from "./cn";
import { THEME_KEY } from "./theme";

type ThemeToggleProps = {
  /** Text for screen readers and the hint shown on hover. */
  label: string;
  /**
   * Saves the choice in `localStorage`. Give a function to decide at each click, for example after checking the cookie consent.
   * @default true
   */
  remember?: boolean | (() => boolean);
  /**
   * Name used in `localStorage`. Must be the same as for `ThemeScript`.
   * @default "sakura-theme"
   */
  storageKey?: string;
  /** Extra CSS classes for the component. */
  className?: string;
};

const isDark = () => {
  const { theme } = document.documentElement.dataset;
  return theme === "system" ? matchMedia("(prefers-color-scheme: dark)").matches : theme === "dark";
};

const allowed = (remember: boolean | (() => boolean)) => (typeof remember === "function" ? remember() : remember);

/**
 * A button that switches between light and dark mode.
 * @example
 * <ThemeToggle label="Change theme" />
 */
const ThemeToggle = ({ label, remember = true, storageKey = THEME_KEY, className }: ThemeToggleProps) => {
  useEffect(() => {
    if (!allowed(remember)) return;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved === "light" || saved === "dark") document.documentElement.dataset.theme = saved;
    } catch {
      return;
    }
  }, [remember, storageKey]);

  const handleToggle = () => {
    const next = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    if (!allowed(remember)) return;
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      return;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      title={label}
      className={cn(
        "inline-grid size-9 place-items-center rounded-sm text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-primary",
        className,
      )}
    >
      <Icon name="moon" size={18} label={label} className="dark:hidden" />
      <Icon name="sun" size={18} label={label} className="hidden dark:block" />
    </button>
  );
};

export default ThemeToggle;
