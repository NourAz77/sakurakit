import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { renamed } from "./lib/create.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");
const template = join(here, "template");

rmSync(template, { recursive: true, force: true });

if (!process.argv.includes("--clean")) {
  const files = execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { cwd: root, encoding: "utf8" })
    .split("\0")
    .filter((file) => file && !/^(packages|brand|\.github)\//.test(file) && file !== "LICENSE" && existsSync(join(root, file)));

  for (const file of files) {
    const target = join(template, renamed[file] ?? file);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, file), target);
  }

  const change = (name, from, edit) => {
    const path = join(template, name);
    const text = readFileSync(path, "utf8");
    if (!text.includes(from)) throw new Error(`${name}: "${from}" not found`);
    writeFileSync(path, edit(text));
  };
  const { version } = JSON.parse(readFileSync(join(root, "packages/sakuraui/package.json"), "utf8"));
  const local = "file:packages/sakuraui";
  change("package.json", local, (text) => text.replace(local, `^${version}`));
  change(renamed["package-lock.json"], local, (text) => {
    const lock = JSON.parse(text);
    lock.packages[""].dependencies["sakurakit-ui"] = `^${version}`;
    delete lock.packages["packages/sakuraui"];
    delete lock.packages["node_modules/sakurakit-ui"];
    return `${JSON.stringify(lock, null, 2)}\n`;
  });
  change("Dockerfile", "packages/sakuraui", (text) => text.replace(/^COPY .*packages\/sakuraui.*\n/gm, ""));
  console.error(`template: ${files.length} files`);
}
