import { randomBytes } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";

export const renamed = { ".gitignore": "_gitignore", "package-lock.json": "_package-lock.json" };

export const defaults = { languages: ["en"], gradients: true, demo: true };

const demoPaths = [
  "src/components/organisms/ComponentShowcase",
  "src/components/organisms/FeatureGuide",
  "src/components/organisms/HomeHero",
  "src/components/organisms/ThemeGuide",
  "src/components/templates/DocsTemplate",
  "src/components/molecules/DocNav",
  "src/components/molecules/DocSection",
];

const plainHomePage = `import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { Band, Container, Heading } from "sakurakit-ui/next";
import { JsonLd } from "@/components/atoms";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/siteUrl";

export const generateMetadata = async (): Promise<Metadata> => pageMetadata({ path: "" });

const HomePage = async () => {
  const { title, text } = await getContent("home");
  const locale = await getLocale();
  const t = await getTranslations("metadata");

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: t("title"), url: absoluteUrl(locale), inLanguage: locale }} />
      <Band as="section" glow>
        <Container className="flex flex-col gap-6 py-28">
          <Heading level={1} className="text-band-foreground">
            {title}
          </Heading>
          <p className="max-w-xl text-lg text-band-muted">{text}</p>
        </Container>
      </Band>
    </>
  );
};

export default HomePage;
`;

export const slugOf = (name) =>
  name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const titleOf = (slug) => slug.replace(/(^|-)([a-z0-9])/g, (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase());

export const parseLanguages = (value) => {
  const codes = value.split(/[\s,]+/).filter(Boolean).map((code) => {
    try {
      const [canonical] = Intl.getCanonicalLocales(code);
      if (new Intl.DisplayNames(["en"], { type: "language", fallback: "none" }).of(canonical)) return canonical;
    } catch {}
    throw new Error(`"${code}" is not a language code. Use codes like en, fr, ja or pt-BR.`);
  });
  if (codes.length === 0) throw new Error("Choose at least one language, for example: en");
  return [...new Set(codes)];
};

export const checkTarget = (directory) => {
  const target = resolve(directory);
  if (!slugOf(basename(target))) throw new Error("The project name needs at least one letter or number (a-z, 0-9).");
  if (existsSync(target) && readdirSync(target).some((file) => file !== ".git")) {
    throw new Error(`${target} already exists and is not empty. Choose another name.`);
  }
  return target;
};

export const createProject = ({ template, target, languages, gradients, demo, packageManager = "npm", timeZone = "UTC" }) => {
  const at = (path) => join(target, path);
  const edit = (path, ...changes) => {
    let text = readFileSync(at(path), "utf8");
    for (const [from, to] of changes) {
      if (!(from instanceof RegExp ? from.test(text) : text.includes(from))) throw new Error(`Template mismatch in ${path}: ${from}`);
      text = text.replace(from, typeof to === "string" ? () => to : to);
    }
    writeFileSync(at(path), text);
  };
  const editJson = (path, change) => {
    const json = JSON.parse(readFileSync(at(path), "utf8"));
    change(json);
    writeFileSync(at(path), `${JSON.stringify(json, null, 2)}\n`);
  };
  const localesIn = (path) => readdirSync(at(path)).map((file) => file.replace(/\.json$/, ""));

  const slug = slugOf(basename(target));
  const title = titleOf(slug);

  mkdirSync(target, { recursive: true });
  cpSync(template, target, { recursive: true });
  for (const [name, stored] of Object.entries(renamed)) renameSync(at(stored), at(name));

  editJson("package.json", (json) => {
    json.name = slug;
    for (const [name, script] of Object.entries(json.scripts)) json.scripts[name] = script.replace("NODE_OPTIONS=--use-system-ca ", "");
  });
  if (packageManager === "npm") {
    editJson("package-lock.json", (json) => {
      json.name = slug;
      json.packages[""].name = slug;
    });
  } else {
    rmSync(at("package-lock.json"));
    if (packageManager === "pnpm") writeFileSync(at("pnpm-workspace.yaml"), "strictDepBuilds: false\n");
  }

  edit(
    "src/lib/site.ts",
    [/SITE_KEY = ".*?"/, `SITE_KEY = "${slug}"`],
    [/(LANGUAGES: .*? = )\[.*?\];/, (_, start) => `${start}${JSON.stringify(languages).replaceAll(",", ", ")};`],
    [/GRADIENTS: boolean = \w+/, `GRADIENTS: boolean = ${gradients}`],
    [/TIME_ZONE = ".*?"/, `TIME_ZONE = "${timeZone}"`],
  );
  if (!gradients) edit("src/app/icon.svg", [/<defs>.*<\/defs>/, ""], ["url(#g)", "#7c3aed"]);
  edit("docker-compose.yml", ["IMAGE_NAME:-sakurakit", `IMAGE_NAME:-${slug}`]);

  const kept = new Set(["en", ...languages]);
  for (const locale of localesIn("src/messages")) if (!kept.has(locale)) rmSync(at(`src/messages/${locale}.json`));
  for (const locale of localesIn("src/content")) if (!kept.has(locale)) rmSync(at(`src/content/${locale}`), { recursive: true });

  for (const locale of localesIn("src/messages")) {
    editJson(`src/messages/${locale}.json`, (json) => {
      json.metadata.title = title;
      for (const row of json.cookies.rows) row.name = row.name.replace(/^app(?=[_-])/, slug);
    });
  }

  if (!demo) {
    for (const path of demoPaths) rmSync(at(path), { recursive: true });
    for (const level of ["organisms", "templates", "molecules"]) {
      const names = demoPaths.filter((path) => path.includes(`/${level}/`)).map((path) => basename(path));
      const index = `src/components/${level}/index.ts`;
      const lines = readFileSync(at(index), "utf8").split("\n").filter((line) => !names.some((name) => line.includes(`"./${name}"`)));
      writeFileSync(at(index), lines.join("\n"));
    }
    writeFileSync(at("src/app/[locale]/page.tsx"), plainHomePage);
    for (const locale of localesIn("src/content")) {
      const { metadata } = JSON.parse(readFileSync(at(`src/messages/${locale}.json`), "utf8"));
      writeFileSync(at(`src/content/${locale}/home.json`), `${JSON.stringify({ title, text: metadata.description }, null, 2)}\n`);
    }
  }

  const readme = readFileSync(at("README.md"), "utf8");
  const run = packageManager === "npm" ? "npm run" : packageManager;
  const start = `# ${title}

Created with [SakuraKit](https://www.npmjs.com/package/create-sakurakit).

## Start

\`\`\`bash
${packageManager} install
${run} dev
\`\`\`

`;
  const cut = readme.indexOf("Then make it yours:");
  if (cut < 0) throw new Error("Template mismatch in README.md");
  const guide = `Make it yours:${readme.slice(cut + "Then make it yours:".length)}`;
  const withoutDemo = (text) =>
    text
      .replace(/^\| Home page \|.*\n/m, "| Home page | `src/app/[locale]/page.tsx` and `src/content/*/home.json` |\n")
      .replace(/The component showcase is .*?; the contact example/, "The contact example")
      .replace(/^- \*\*Component showcase\*\*.*\n/m, "")
      .replace(/^The showcase text is .*\n/m, "")
      .replaceAll(", ComponentShowcase", "");
  writeFileSync(at("README.md"), start + (demo ? guide : withoutDemo(guide)));

  const env = readFileSync(at(".env.example"), "utf8");
  writeFileSync(at(".env.local"), env.replace(/^SESSION_SECRET=.*$/m, () => `SESSION_SECRET=${randomBytes(32).toString("base64")}`));

  return { slug, title };
};
