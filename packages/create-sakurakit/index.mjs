#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { createInterface } from "node:readline/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { checkTarget, createProject, defaults, parseLanguages } from "./lib/create.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const template = join(here, "template");

const help = `
Usage: npx create-sakurakit [name] [options]

  --languages <codes>   Languages, the first is the default: en,fr,ja
  --gradient, --plain   Gradients (default) or plain colors
  --demo, --no-demo     Keep the component showcase (default) or start with an empty home page
  --no-install          Do not install the dependencies
  --no-git              Do not create a git repository
  -y, --yes             Use the defaults without asking
  -h, --help            Show this help
  -v, --version         Show the version
`;

const detectPackageManager = () => {
  const name = process.env.npm_config_user_agent?.split("/")[0];
  return ["pnpm", "yarn", "bun"].includes(name) ? name : "npm";
};

const run = (command, args, cwd, stdio = "inherit") =>
  spawnSync(command, args, { cwd, stdio, shell: process.platform === "win32" }).status === 0;

const askUntilValid = async (ask, question, fallback, parse) => {
  for (;;) {
    const answer = (await ask(question)).trim() || fallback;
    try {
      return parse(answer);
    } catch (error) {
      console.log(`  ${error.message}`);
    }
  }
};

const yesNo = (fallback) => (answer) => {
  if (answer === "") return fallback;
  if (/^y(es)?$/i.test(answer)) return true;
  if (/^no?$/i.test(answer)) return false;
  throw new Error("Answer y or n.");
};

const main = async () => {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      languages: { type: "string" },
      gradient: { type: "boolean" },
      plain: { type: "boolean" },
      demo: { type: "boolean" },
      "no-demo": { type: "boolean" },
      "no-install": { type: "boolean" },
      "no-git": { type: "boolean" },
      yes: { type: "boolean", short: "y" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });

  if (values.help) return console.log(help);
  if (values.version) return console.log(JSON.parse(readFileSync(join(here, "package.json"), "utf8")).version);
  if (!existsSync(template)) throw new Error("The template is missing. Run: npm run template");

  let target = positionals[0] === undefined ? undefined : checkTarget(positionals[0]);
  let languages = values.languages === undefined ? undefined : parseLanguages(values.languages);
  let gradients = values.plain ? false : values.gradient ? true : undefined;
  let demo = values["no-demo"] ? false : values.demo ? true : undefined;

  if (!values.yes && process.stdin.isTTY) {
    const input = createInterface({ input: process.stdin, output: process.stdout });
    input.on("SIGINT", () => {
      console.log("\nCancelled.");
      process.exit(130);
    });
    const ask = (question) => input.question(question);
    console.log("\n🌸 SakuraKit\n");
    target ??= await askUntilValid(ask, "Project name (my-app): ", "my-app", checkTarget);
    languages ??= await askUntilValid(ask, "Languages, first is the default (en): ", "en", parseLanguages);
    gradients ??= await askUntilValid(ask, "Use gradients? No means plain colors (Y/n): ", "", yesNo(defaults.gradients));
    demo ??= await askUntilValid(ask, "Keep the component showcase on the home page? (Y/n): ", "", yesNo(defaults.demo));
    input.close();
  }

  target ??= checkTarget("my-app");
  const packageManager = detectPackageManager();
  createProject({
    template,
    target,
    languages: languages ?? defaults.languages,
    gradients: gradients ?? defaults.gradients,
    demo: demo ?? defaults.demo,
    packageManager,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
  console.log(`\nCreated ${target}`);

  if (!values["no-git"] && !run("git", ["rev-parse", "--is-inside-work-tree"], target, "ignore")) run("git", ["init", "-q"], target, "ignore");

  let installed = false;
  if (!values["no-install"]) {
    console.log(`Installing the dependencies with ${packageManager}…\n`);
    installed = run(packageManager, ["install"], target);
    if (!installed) console.log("\nThe installation failed: your project is ready, but run the install again.");
  }

  const path = relative(process.cwd(), target);
  const steps = [
    path && `cd ${path.includes(" ") ? `"${path}"` : path}`,
    !installed && `${packageManager} install`,
    packageManager === "npm" ? "npm run dev" : `${packageManager} dev`,
  ].filter(Boolean);
  console.log(`\n🌸 Next steps:\n\n${steps.map((step) => `  ${step}`).join("\n")}\n`);
};

main().catch((error) => {
  console.error(`\n${error.message}\n`);
  process.exit(1);
});
