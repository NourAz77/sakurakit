import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { __unstable__loadDesignSystem as loadDesignSystem, compile, optimize } from "@tailwindcss/node";
import ts from "typescript";

const here = dirname(fileURLToPath(import.meta.url));
const own = join(here, "src");
const build = join(here, ".build");
const dist = join(here, "dist");
const PREFIX = "sk";

const versions = {
  react: {},
  next: { "image.tsx": "next/image", "default-link.ts": "next/link" },
};

const clean = () => [build, dist].forEach((path) => rmSync(path, { recursive: true, force: true }));

const filesIn = (path) => (statSync(path).isDirectory() ? readdirSync(path).flatMap((name) => filesIn(join(path, name))) : [path]);

const collect = (version) =>
  new Map(
    filesIn(own)
      .map((path) => [relative(own, path).replaceAll("\\", "/"), path])
      .filter(([name]) => /\.tsx?$/.test(name) && !versions[version][name])
      .map(([name, path]) => [name, readFileSync(path, "utf8")]),
  );

const resolver = (files, replaced) => (from, specifier) => {
  if (!specifier.startsWith(".")) return specifier;
  const base = join(dirname(from), specifier).replaceAll("\\", "/");
  const candidates = [`${base}.ts`, `${base}.tsx`, `${base}/index.ts`];
  const outside = candidates.find((path) => replaced[path]);
  if (outside) return replaced[outside];
  const found = candidates.find((path) => files.has(path));
  if (!found) throw new Error(`${from}: cannot resolve ${specifier}`);
  const link = relative(dirname(from), found).replaceAll("\\", "/").replace(/\.tsx?$/, ".js");
  return link.startsWith(".") ? link : `./${link}`;
};

const transform = (name, source, resolveImport, isClass, used) => {
  const file = ts.createSourceFile(name, source, ts.ScriptTarget.Latest, true, name.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const edits = [];

  const classes = (text, where) => {
    const tokens = text.split(/\s+/).filter(Boolean);
    const known = tokens.filter(isClass);
    if (known.length === 0) return text;
    if (known.length < tokens.length) throw new Error(`${where}: unknown classes ${tokens.filter((token) => !isClass(token)).join(", ")}`);
    return text.replace(/\S+/g, (token) => {
      if (token === "sakura-band-glow") return token;
      const prefixed = `${PREFIX}:${token}`;
      used.add(prefixed);
      return prefixed;
    });
  };

  const skipped = (node) => {
    const { parent } = node;
    if (ts.isLiteralTypeNode(parent) || ts.isBindingElement(parent) || ts.isParameter(parent)) return true;
    if (ts.isJsxAttribute(parent)) return !/className$/i.test(parent.name.getText());
    if (ts.isPropertyAssignment(parent) && parent.name === node) return true;
    return ts.isBinaryExpression(parent) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(parent.operatorToken.kind);
  };

  const visit = (node) => {
    if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
      edits.push([node.moduleSpecifier.getStart() + 1, node.moduleSpecifier.end - 1, resolveImport(name, node.moduleSpecifier.text)]);
      return;
    }
    if ((ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) && !skipped(node)) {
      const start = node.getStart() + 1;
      const text = source.slice(start, node.end - 1);
      const next = classes(text, name);
      if (next !== text) edits.push([start, node.end - 1, next]);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);

  return edits.sort((a, b) => b[0] - a[0]).reduce((text, [start, end, value]) => text.slice(0, start) + value + text.slice(end), source);
};

const emit = (paths) => {
  const program = ts.createProgram(paths, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    lib: ["lib.dom.d.ts", "lib.dom.iterable.d.ts", "lib.es2022.d.ts"],
    types: [],
    strict: true,
    skipLibCheck: true,
    declaration: true,
    rootDir: build,
    outDir: dist,
  });
  const result = program.emit();
  const problems = [...ts.getPreEmitDiagnostics(program), ...result.diagnostics];
  if (problems.length > 0) {
    throw new Error(ts.formatDiagnostics(problems, { getCanonicalFileName: (name) => name, getCurrentDirectory: () => here, getNewLine: () => "\n" }));
  }
};

const ownDividers = (css) => css.replace(/:where\((\.sk\\:(?:divide|space)-[^()]*:not\(:last-child\))\)/g, "$1");

const run = async () => {
  const theme = readFileSync(join(own, "tailwind.css"), "utf8");
  const input = (options) => `@import "tailwindcss/theme.css"${options};\n${theme}\n@tailwind utilities;\n`;

  const design = await loadDesignSystem(input(""), { base: here });
  const cache = new Map();
  const isClass = (token) => {
    if (!cache.has(token)) cache.set(token, /^(group|peer)(\/\w+)?$/.test(token) || token === "sakura-band-glow" || design.candidatesToCss([token])[0] !== null);
    return cache.get(token);
  };

  const used = new Set();
  const paths = [];
  for (const [version, replaced] of Object.entries(versions)) {
    const files = collect(version);
    const resolveImport = resolver(files, replaced);
    for (const [name, source] of files) {
      const path = resolve(build, version, name);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, transform(name, source, resolveImport, isClass, used));
      paths.push(path);
    }
  }
  emit(paths);

  const compiler = await compile(input(` prefix(${PREFIX})`), { base: here, onDependency: () => {} });
  const css = [readFileSync(join(own, "base.css"), "utf8"), ownDividers(compiler.build([...used]))].join("\n");
  writeFileSync(join(dist, "styles.css"), optimize(css, { minify: true }).code);
  writeFileSync(join(dist, "tailwind.css"), theme);
  rmSync(build, { recursive: true, force: true });
  console.error(`sakuraui: ${paths.length} files, ${used.size} classes, ${Math.round(statSync(join(dist, "styles.css")).size / 1024)} kB of CSS`);
};

clean();
if (!process.argv.includes("--clean")) await run();
