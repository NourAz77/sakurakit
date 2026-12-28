import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { parseLanguages, slugOf } from "../lib/create.mjs";

const cli = fileURLToPath(new URL("../index.mjs", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "sakurakit-"));
after(() => rmSync(work, { recursive: true, force: true }));

const create = (...args) => spawnSync(process.execPath, [cli, ...args, "--no-install", "--no-git"], { cwd: work, encoding: "utf8", input: "" });
const read = (...path) => readFileSync(join(work, ...path), "utf8");

test("creates a project with the defaults", () => {
  const result = create("my-app", "-y");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(JSON.parse(read("my-app", "package.json")).name, "my-app");
  assert.equal(JSON.parse(read("my-app", "package-lock.json")).name, "my-app");
  assert.match(read("my-app", "src/lib/site.ts"), /LANGUAGES: .* = \["en"\];/);
  assert.match(read("my-app", "src/lib/site.ts"), /GRADIENTS: boolean = true/);
  assert.match(read("my-app", "src/app/icon.svg"), /linearGradient/);
  assert.match(read("my-app", ".env.local"), /^SESSION_SECRET=.{44}$/m);
  assert.match(read("my-app", ".gitignore"), /\.env\*/);
  assert.deepEqual(readdirSync(join(work, "my-app/src/messages")), ["en.json"]);
  assert.doesNotMatch(read("my-app", "package.json"), /NODE_OPTIONS/);
  assert.ok(!existsSync(join(work, "my-app/packages")));
  assert.ok(!existsSync(join(work, "my-app/brand")));
  assert.ok(!existsSync(join(work, "my-app/.github")));
  assert.match(JSON.parse(read("my-app", "package.json")).dependencies["sakurakit-ui"], /^\^\d/);
  assert.doesNotMatch(read("my-app", "package-lock.json"), /packages\/sakuraui/);
  assert.doesNotMatch(read("my-app", "Dockerfile"), /sakuraui/);
});

test("applies languages, plain colors and no demo", () => {
  const result = create("Mon Projet", "--languages", "fr,ja,es", "--plain", "--no-demo");
  assert.equal(result.status, 0, result.stderr);
  const site = read("Mon Projet", "src/lib/site.ts");
  assert.match(site, /= \["fr", "ja", "es"\];/);
  assert.match(site, /GRADIENTS: boolean = false/);
  assert.match(site, /SITE_KEY = "mon-projet"/);
  assert.doesNotMatch(read("Mon Projet", "src/app/icon.svg"), /gradient|url\(/i);
  assert.match(read("Mon Projet", "src/app/icon.svg"), /fill="#7c3aed"/);
  assert.deepEqual(readdirSync(join(work, "Mon Projet/src/messages")).sort(), ["en.json", "fr.json", "ja.json"]);
  assert.equal(JSON.parse(read("Mon Projet", "src/messages/fr.json")).metadata.title, "Mon Projet");
  assert.equal(JSON.parse(read("Mon Projet", "src/messages/fr.json")).cookies.rows[0].name, "mon-projet_sid");
  assert.ok(!existsSync(join(work, "Mon Projet/src/components/organisms/ComponentShowcase")));
  assert.doesNotMatch(read("Mon Projet", "src/components/organisms/index.ts"), /Showcase|Guide|HomeHero/);
  assert.doesNotMatch(read("Mon Projet", "README.md"), /showcase/i);
});

test("accepts the languages of the template unchanged", () => {
  const result = create("all", "-y", "--languages", "en,fr,ar,ja,zh");
  assert.equal(result.status, 0, result.stderr);
  assert.equal(readdirSync(join(work, "all/src/messages")).length, 5);
});

test("adapts the project to the package manager", () => {
  const env = { ...process.env, npm_config_user_agent: "pnpm/11.0.0 node/v24.0.0" };
  const result = spawnSync(process.execPath, [cli, "with-pnpm", "-y", "--no-install", "--no-git"], { cwd: work, encoding: "utf8", input: "", env });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /pnpm dev/);
  assert.ok(!existsSync(join(work, "with-pnpm/package-lock.json")));
  assert.match(read("with-pnpm", "pnpm-workspace.yaml"), /strictDepBuilds: false/);
  assert.ok(!existsSync(join(work, "my-app/pnpm-workspace.yaml")));
});

test("gives every project its own secret", () => {
  create("one", "-y");
  create("two", "-y");
  assert.notEqual(read("one", ".env.local"), read("two", ".env.local"));
});

test("never writes into a folder that has files", () => {
  create("busy", "-y");
  writeFileSync(join(work, "busy/mine.txt"), "keep");
  const result = create("busy", "-y");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /not empty/);
  assert.equal(read("busy", "mine.txt"), "keep");
});

test("rejects bad language codes", () => {
  const result = create("bad", "--languages", "en,french!");
  assert.equal(result.status, 1);
  assert.match(result.stderr, /not a language code/);
  assert.ok(!existsSync(join(work, "bad")));
  assert.deepEqual(parseLanguages("EN, pt-br en"), ["en", "pt-BR"]);
  assert.equal(slugOf("Café Déjà!"), "cafe-deja");
});
