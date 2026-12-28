# <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/NourAz77/sakurakit/main/brand/sakurakit-dark.svg"><img src="https://raw.githubusercontent.com/NourAz77/sakurakit/main/brand/sakurakit.svg" alt="SakuraKit" height="56"></picture>

Create a Next.js project with the basics already done: components, dark mode, languages, SEO, forms and security.

```bash
npx create-sakurakit my-app
```

It asks a few questions, creates the project and installs everything:

```
🌸 SakuraKit

Languages, first is the default (en): en,fr,ja
Use gradients? No means plain colors (Y/n): y
Keep the component showcase on the home page? (Y/n): y
```

Then start it and open http://localhost:3000:

```bash
cd my-app
npm run dev
```

## What you get

| | |
|---|---|
| **Stack** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| **Components** | About 40 from [SakuraUI](https://www.npmjs.com/package/@sakurakit/ui), with light and dark mode |
| **Languages** | Any language, right-to-left included. English, French, Arabic, Japanese and Chinese are already translated |
| **SEO** | Metadata, Open Graph image, sitemap, robots and hreflang links |
| **Security** | Security headers, a signed anonymous session, origin checks and rate limiting |
| **Pages** | Home, contact form, cookies with a consent banner, 404 and error pages |
| **Deploy** | A Dockerfile and `docker-compose.yml`, both optional |

## Options

Every question has an option, so you can also create a project without being asked anything:

```bash
npx create-sakurakit my-app --languages fr,en --plain --no-demo
```

| Option | What it does |
|---|---|
| `--languages en,fr,ja` | Languages, the first is the default. Any code works; text not translated yet shows in English |
| `--gradient` / `--plain` | Gradients (default) or plain colors |
| `--demo` / `--no-demo` | Keep the component showcase (default) or start with an empty home page |
| `--no-install` | Do not install the dependencies |
| `--no-git` | Do not create a git repository |
| `-y`, `--yes` | Use the defaults without asking |
| `-h`, `--help` | Show the help |
| `-v`, `--version` | Show the version |

It also works with `npm create sakurakit`, `pnpm create sakurakit`, `yarn create sakurakit` and `bun create sakurakit`.

## Make it yours

| What | Where |
|---|---|
| Languages, gradients, menu links, contact e-mail | `src/lib/site.ts` |
| Site title and all the interface text | `src/messages/*.json` |
| Colors | the top of `src/app/globals.css` |
| Fonts | `src/app/[locale]/layout.tsx` |
| Home page | `src/app/[locale]/page.tsx` |

The project's own README explains the rest: folders, conventions, forms, API and deployment.

## Good to know

- The project is yours. Nothing connects it to this package once it is created.
- It never writes into a folder that already has files.
- `.env.local` is created with a new secret for each project. Git ignores it, so set `SESSION_SECRET` yourself on your server.
- `npm run check` runs the linter, the type check and the translation check.

Needs Node.js 20.19, 22.13, 24 or later.

## Help

Found a problem or have an idea? [Open an issue](https://github.com/NourAz77/sakurakit/issues). Contributions are welcome.

## License

MIT
