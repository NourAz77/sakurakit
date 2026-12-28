"use client";

import { type Theme, THEME_KEY } from "./theme";

type ThemeScriptProps = {
  /**
   * The theme when nothing is saved. `system` follows the visitor's device.
   * @default "system"
   */
  defaultTheme?: Theme;
  /**
   * Name used in `localStorage`. Must be the same as for `ThemeToggle`.
   * @default "sakura-theme"
   */
  storageKey?: string;
  /** The nonce of your Content Security Policy, if you use one. */
  nonce?: string;
};

/**
 * Applies the saved theme before the page appears, so it does not flash. Put it in the `<head>` of the Next.js root layout,
 * and add `suppressHydrationWarning` to `<html>`.
 * @example
 * <ThemeScript defaultTheme="system" />
 */
const ThemeScript = ({ defaultTheme = "system", storageKey = THEME_KEY, nonce }: ThemeScriptProps) => {
  const values = [storageKey, defaultTheme].map((value) => JSON.stringify(value).replaceAll("<", "\\u003c")).join(",");
  const code = `(function(k,d){var t;try{t=localStorage.getItem(k)}catch(e){}document.documentElement.dataset.theme=t==="light"||t==="dark"?t:d})(${values})`;

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      nonce={nonce}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
};

export default ThemeScript;
