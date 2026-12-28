import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import * as ui from "../dist/react/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const read = (path) => readFileSync(join(root, path), "utf8");
const css = read("dist/styles.css");
const files = (folder) =>
  readdirSync(join(dist, folder), { recursive: true })
    .filter((name) => name.endsWith(".js"))
    .map((name) => ({ name, code: readFileSync(join(dist, folder, name), "utf8") }));
const exported = (folder) => [...read(`dist/${folder}/index.d.ts`).matchAll(/default as (\w+)/g)].map((match) => match[1]).sort();
const render = (component, props, ...children) => renderToStaticMarkup(createElement(component, props, ...children));

test("the React version has no Next.js code", () => {
  for (const { name, code } of files("react")) assert.doesNotMatch(code, /from "next/, name);
});

test("the Next.js version uses the Next.js image and link", () => {
  const code = files("next").map((file) => file.code).join("\n");
  assert.match(code, /from "next\/image"/);
  assert.match(code, /from "next\/link"/);
});

test("both versions have the same components", () => {
  assert.deepEqual(exported("react"), exported("next"));
  for (const name of exported("react")) assert.equal(typeof ui[name], "function", name);
});

test("components that use hooks are client components", () => {
  for (const folder of ["react", "next"]) {
    for (const { name, code } of files(folder)) {
      if (/\buse(State|Effect|Ref|Context)\(/.test(code)) assert.match(code, /^"use client";/, name);
    }
  }
});

test("every class has its style", () => {
  const defined = css.replaceAll("\\", "");
  for (const { name, code } of files("react")) {
    for (const [token] of code.matchAll(/sk:[^\s"'`]+/g)) {
      if (!/^sk:(group|peer)(\/|$)/.test(token)) assert.ok(defined.includes(`.${token}`), `${name}: ${token}`);
    }
  }
});

test("the styles only touch SakuraUI elements", () => {
const open = css.replace(/:where\([^)]*\)\[class/g, "[class");
  assert.equal(open.match(/(^|[},])(html|body|h[1-6]|a|p|button|input|ul|ol|img|svg|table)[\s,{:[]/)?.[0], undefined);
});

test("links and images render as plain elements in React", () => {
  assert.match(render(ui.LinkButton, { href: "/about" }, "About"), /^<a [^>]*href="\/about"/);
  assert.match(render(ui.Avatar, { name: "Mia Stone", src: "/mia.png" }), /<img [^>]*alt="Mia Stone"/);
  assert.match(render(ui.Avatar, { name: "Mia Stone" }), />MS</);
});

test("UIProvider replaces the link", () => {
  const RouterLink = ({ href, children }) => createElement("a", { "data-router": href }, children);
  const html = render(ui.UIProvider, { link: RouterLink }, createElement(ui.LinkButton, { href: "/about" }, "About"));
  assert.match(html, /data-router="\/about"/);
});

const runThemeScript = (props, saved) => {
  const code = render(ui.ThemeScript, props).match(/>(.*)<\/script>/)[1];
  const dataset = {};
  const localStorage = { getItem: (key) => saved[key] ?? null };
  new Function("document", "localStorage", code)({ documentElement: { dataset } }, localStorage);
  return dataset.theme;
};

test("ThemeScript applies the saved theme, or the default one", () => {
  assert.equal(runThemeScript({}, {}), "system");
  assert.equal(runThemeScript({ defaultTheme: "light" }, {}), "light");
  assert.equal(runThemeScript({}, { "sakura-theme": "dark" }), "dark");
  assert.equal(runThemeScript({}, { "sakura-theme": "wrong" }), "system");
  assert.equal(runThemeScript({ storageKey: "mine" }, { mine: "dark" }), "dark");
  assert.doesNotMatch(render(ui.ThemeScript, { storageKey: "</script><b>" }), /<b>/);
});

test("every component and option has a description for autocomplete", () => {
  for (const folder of ["react", "next"]) {
    const entry = join(dist, folder, "index.d.ts");
    const program = ts.createProgram([entry], { jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, strict: true, skipLibCheck: true, types: [] });
    const checker = program.getTypeChecker();
    const described = (symbol) => symbol.getDocumentationComment(checker).length > 0;
    const missing = [];
    let options = 0;
    for (const item of checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(entry)))) {
      const symbol = item.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(item) : item;
      if (!symbol.valueDeclaration) continue;
      if (!described(symbol)) missing.push(item.name);
      const [props] = checker.getTypeOfSymbol(symbol).getCallSignatures()[0]?.parameters ?? [];
      if (!props || !/^[A-Z]/.test(item.name)) continue;
      for (const option of checker.getTypeOfSymbol(props).getProperties()) {
        if (option.name === "children" || !option.declarations?.every((declaration) => declaration.getSourceFile().fileName.startsWith(dist.replaceAll("\\", "/")))) continue;
        options++;
        if (!described(option)) missing.push(`${item.name}.${option.name}`);
      }
    }
    assert.deepEqual(missing, []);
    assert.ok(options > 80, `${options} options checked`);
  }
});

test("every file named in package.json exists", () => {
  const { exports, types, typesVersions } = JSON.parse(read("package.json"));
  assert.deepEqual(Object.keys(exports["."]), ["types", "default"]);
  const named = [types, ...typesVersions["*"].next, ...Object.values(exports).flatMap((value) => (typeof value === "string" ? value : Object.values(value)))];
  for (const path of named) assert.doesNotThrow(() => read(path), path);
});

test("the README shows every component and its examples are valid", () => {
  const readme = read("README.md");
  for (const name of exported("react")) assert.match(readme, new RegExp(`<${name}\\b`), name);

  const examples = [...readme.matchAll(/```tsx\n([\s\S]*?)```/g)].map((match) => match[1]);
  assert.ok(examples.length > 5);
  const folder = mkdtempSync(join(root, ".readme-"));
  try {
    const path = join(folder, "examples.tsx");
    const body = examples.map((example, index) => `export const Example${index} = () => {\n  const [open, setOpen] = useState(false);\n  return <>{open}${example}<i onClick={() => setOpen(true)} /></>;\n};`);
    writeFileSync(path, `import { useState } from "react";\nimport { ${exported("react").join(", ")} } from "../dist/react/index.js";\n${body.join("\n")}`);
    const program = ts.createProgram([path], {
      jsx: ts.JsxEmit.ReactJSX,
      module: ts.ModuleKind.ESNext,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      target: ts.ScriptTarget.ES2022,
      strict: true,
      noEmit: true,
      skipLibCheck: true,
      types: [],
    });
    const problems = ts.getPreEmitDiagnostics(program).map((problem) => ts.flattenDiagnosticMessageText(problem.messageText, "\n"));
    assert.deepEqual(problems, []);
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
});
