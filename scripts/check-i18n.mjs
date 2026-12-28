import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const MESSAGES = "src/messages";
const CONTENT = "src/content";
const reference = process.argv[2] ?? "en";
const others = readdirSync(MESSAGES)
  .filter((file) => file.endsWith(".json"))
  .map((file) => file.replace(/\.json$/, ""))
  .filter((locale) => locale !== reference);

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));

const keysOf = (value, prefix = "") => {
  if (value === null || typeof value !== "object") return [prefix];
  return Object.entries(value).flatMap(([key, child]) => keysOf(child, prefix ? `${prefix}.${key}` : key));
};

const compare = (label, referencePath, otherPath) => {
  if (!existsSync(otherPath)) {
    console.error(`✗ ${label}: file is missing`);
    return 1;
  }
  const expected = new Set(keysOf(readJson(referencePath)));
  const actual = new Set(keysOf(readJson(otherPath)));
  const missing = [...expected].filter((key) => !actual.has(key));
  const extra = [...actual].filter((key) => !expected.has(key));

  missing.forEach((key) => console.error(`✗ ${label}: missing "${key}"`));
  extra.forEach((key) => console.error(`✗ ${label}: unexpected "${key}"`));
  return missing.length + extra.length;
};

const contentFiles = existsSync(join(CONTENT, reference)) ? readdirSync(join(CONTENT, reference)) : [];

const errors = others.reduce(
  (total, locale) =>
    total +
    compare(`messages/${locale}.json`, join(MESSAGES, `${reference}.json`), join(MESSAGES, `${locale}.json`)) +
    contentFiles.filter((file) => existsSync(join(CONTENT, locale, file))).reduce(
      (sum, file) => sum + compare(`content/${locale}/${file}`, join(CONTENT, reference, file), join(CONTENT, locale, file)),
      0,
    ),
  0,
);

if (errors > 0) {
  console.error(`\n${errors} problem(s) found.`);
  process.exit(1);
}

console.log(`✓ ${[reference, ...others].join(", ")}: all translations have the same keys.`);
