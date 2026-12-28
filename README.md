# <picture><source media="(prefers-color-scheme: dark)" srcset="brand/sakurakit-dark.svg"><img src="brand/sakurakit.svg" alt="SakuraKit" height="56"></picture>

A Next.js starter: the structure, conventions and plumbing every project needs, ready on day one.

## Work on SakuraKit itself

| Folder | What it is |
|---|---|
| `src` | The starter that `create-sakurakit` copies |
| `packages/sakuraui` | The component library. The starter uses it through `@sakurakit/ui/next` |
| `packages/create-sakurakit` | The project builder |
| `brand` | The logos. They are not copied into new projects |

`npm install` builds SakuraUI. After changing one of its components, run `npm run build --prefix packages/sakuraui`.
Publish `@sakurakit/ui` before `create-sakurakit`: new projects install it from npm.

### Contributing

Everyone is welcome to report a problem or open a pull request. Run `npm run check` first, and the tests of the package you changed
with `npm test --prefix packages/sakuraui` or `npm test --prefix packages/create-sakurakit`.

You keep the copyright of what you write, and you share it under the same [MIT license](LICENSE) as the rest. Your name stays on your commits.

## Start a new project

```bash
npx create-sakurakit my-app
```

Then make it yours:

| What | Where |
|---|---|
| Name in `package.json` and the Docker image | `package.json`, `docker-compose.yml` (`IMAGE_NAME`) |
| Cookie / storage prefix, time zone, contact e-mail, nav and footer links, sitemap and private paths | `src/lib/site.ts` |
| Site title and description | `metadata` in `src/messages/*.json` |
| Languages, and which one is the default | `LANGUAGES` in `src/lib/site.ts` |
| Gradients or plain colors | `GRADIENTS` in `src/lib/site.ts` |
| Colors | the tokens at the top of `src/app/globals.css` (light, dark, print) |
| Fonts | `src/app/[locale]/layout.tsx` |
| Logo | put it in `public/images/` and use `<Logo>` in `Header` / `Footer` (both show the title as text by default) |
| Favicon | add `src/app/icon.png` |
| Home page | replace the component showcase in `src/app/[locale]/page.tsx` (or move it to a `/components` page as a reference) |

Delete what you don't need. The component showcase is `organisms/ComponentShowcase` and `src/content/*/home.json`; the contact example is `organisms/ContactForm`, `lib/forms/contact.ts`,
`lib/api/contact.ts`, `app/api/contact` and `app/[locale]/contact`.

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server (`SESSION_SECRET` is required in production) |
| `npm run lint` | ESLint (also enforces arrow functions) |
| `npm run typecheck` | TypeScript, including translation keys |
| `npm run check:i18n` | Checks every locale has the same keys as `en` (messages and content) |
| `npm run check` | All three above |

## Stack

Next.js 16 (App Router, Cache Components, `proxy.ts`) · TypeScript · Tailwind CSS 4 · [SakuraUI](https://www.npmjs.com/package/@sakurakit/ui) · next-intl (any language, RTL included) ·
Zustand · react-hook-form + zod.

## What's included

- **i18n**: locale prefix in every URL, RTL for Arabic, typed message keys, language switch, page content as JSON.
- **Theme**: light / dark from CSS tokens, follows the system until the toggle is used, no flash on load, print styles.
- **SEO**: `pageMetadata()` (canonical, hreflang, Open Graph, Twitter), Open Graph image, `sitemap.xml`, `robots.txt`,
  JSON-LD, `SEO_INDEXING=false` for staging, Google / Bing verification.
- **Security**: security headers, signed anonymous session cookie, same-origin check and a rate limiter for route handlers.
- **Cookies**: consent banner, cookie page with the user's choice; preferences (language, theme) are only stored after "accept all".
- **API layer**: shared `request()` + `ApiError`, `serverApi()` for the backend, `browserApi()` / `useApi()` for the browser.
- **Forms**: one zod schema used by the form (react-hook-form) and by the route handler.
- **State**: a persisted Zustand store example, hydrated after mount by `StoreHydrator` (no hydration mismatch).
- **Component showcase** on the home page, Bootstrap-docs style: every component with a live preview and a usage snippet.
- **Pages**: home, contact (full form example), cookies, 404, error page with retry, catch-all 404.
- **Docker**: multi-stage `Dockerfile` (standalone output, non-root user, optional CA bundle) and `docker-compose.yml`.

## Project structure

```
src/
├── app/
│   ├── [locale]/            Pages (routes). Thin: load data, pick a template, place organisms
│   │   ├── layout.tsx       <html>, fonts, metadata, providers, header / footer
│   │   ├── error.tsx        Error page with retry
│   │   ├── not-found.tsx    404 page
│   │   └── [...rest]/       Sends unknown paths to the 404 page
│   ├── api/                 Route handlers called by the browser (health, contact)
│   ├── globals.css          SakuraUI styles and color tokens (light / dark / print)
│   ├── robots.ts · sitemap.ts
├── components/
│   ├── atoms/               Your own small pieces (JsonLd). Buttons, inputs, cards… come from SakuraUI
│   ├── molecules/           Small groups tied to this project: Breadcrumbs, LanguageSwitch, PageHeader, ThemeToggle…
│   ├── organisms/           Real page sections: Header, Footer, ContactForm, CookieBanner, ComponentShowcase…
│   └── templates/           Page layouts with slots: SiteTemplate, PageTemplate
├── content/<locale>/        Page content as JSON
├── messages/<locale>.json   UI text (buttons, labels, errors) as JSON
├── i18n/                    Locales, routing, locale-aware Link / redirect
├── lib/
│   ├── api/                 http.ts · server.ts · browser.ts · useApi.ts · types.ts · services (contact.ts…)
│   ├── forms/               zod schemas shared by forms and route handlers
│   ├── server/              Server only: session, request helpers (origin, IP, session id), rate limiter
│   ├── stores/              Zustand stores
│   ├── utils/cn.ts          clsx + tailwind-merge
│   ├── consent.ts · useConsent.ts
│   ├── content.ts           Loads page content for the current locale
│   ├── seo.ts · siteUrl.ts
│   └── site.ts              Project settings (name prefix, nav, e-mail…)
└── proxy.ts                 Locale prefix, session cookie, drops the locale cookie without consent
```

## Conventions

- **TypeScript + arrow functions everywhere.** `const Button = () => …` then `export default Button`. ESLint enforces it.
- **One folder per component**: `Button/Button.tsx` + `Button/index.ts`, and add it to the level's `index.ts`.
  Import from the level: `import { PageHeader } from "@/components/molecules"`.
- **Buttons, cards, forms and other basics come from SakuraUI**: `import { Button } from "@sakurakit/ui/next"`.
  Change them with `className` or the color tokens. For something different, add your own component in `atoms` or `molecules`.
- **Atoms and molecules never translate.** They get their text through props.
  Organisms and pages call `useTranslations` / `getTranslations` and pass plain strings down.
- **No hard-coded text.** UI text goes in `src/messages/*.json`, page content in `src/content/*/*.json`.
- **Colors come from tokens** in `src/app/globals.css` (`bg-primary`, `text-muted-foreground`, `bg-band`…).
  Change the values, keep the names, don't add raw colors in components. See [Theming](#theming).
- **Cards** use `shadow-card`, raised elements `shadow-lift`. `<Band>` is the dark strip (hero, page titles, footer).
- **Use logical CSS** for RTL: `ms-` / `me-` / `ps-` / `pe-` / `start-` / `end-`, never `ml-` / `mr-` / `left-` / `right-`.
  Directional icons (`arrow`, `external`) flip automatically in RTL.
- **Use `Link` from `@/i18n/navigation`**, not `next/link`, so the locale stays in the URL.
- **No comments in code**: names explain, the README explains the rest.

## Components

Open the home page (`npm run dev`, then http://localhost:3000) to see every component live, in light / dark and LTR / RTL.

| Level | Components |
|---|---|
| SakuraUI | Accordion, Alert, Avatar, Badge, Band, Button / LinkButton, Card, Checkbox, ConfirmDialog, Container, DataTable, Dropdown, EmailLink, EmptyState, FormField, Heading, Icon, Input, Label, Logo, Modal, NavMenu, Note, Pagination, Progress, Radio, SectionTitle, Select, Spinner, StepIndicator, Switch, Tabs, Tag, Text, Textarea, Tooltip |
| Atoms | JsonLd |
| Molecules | Breadcrumbs, CurrentNavMenu, DocNav, DocSection, LanguageSwitch, PageHeader, ThemeToggle |
| Organisms | Header, Footer, CookieBanner, CookiePreferences, ContactForm, ComponentShowcase |
| Templates | SiteTemplate, PageTemplate |

Tabs, Dropdown, Modal and ConfirmDialog are Client Components; Accordion uses native `details` and works without JavaScript.
The showcase text is translated in the five included languages; any other language shows it in English.

## Theming

Everything visual is in **one block**: `:root` at the top of `src/app/globals.css`. Each token is one line with its
light and dark value, `light-dark(<light>, <dark>)`, so a re-brand never touches components.

```css
:root {
  --sakura-primary: light-dark(#1d4ed8, #93c5fd);
  --sakura-primary-hover: light-dark(#1e40af, #bfdbfe);
  --sakura-primary-end: light-dark(#4338ca, #a5b4fc);
  --sakura-band: light-dark(#172554, #0b1229);
  --sakura-radius: 8px;
}
```

| Token | Used for |
|---|---|
| `--sakura-primary`, `--sakura-primary-hover`, `--sakura-primary-foreground` | Buttons, links, focus rings, active tab / nav, switch, progress. `bg-primary-soft` is mixed from it |
| `--sakura-background`, `--sakura-surface` | Page background, cards / inputs / header |
| `--sakura-foreground`, `--sakura-heading`, `--sakura-muted-foreground` | Body text, headings, secondary text |
| `--sakura-muted`, `--sakura-border`, `--sakura-input` | Subtle fills (table header, code), borders, form control borders |
| `--sakura-info`, `--sakura-success`, `--sakura-warning`, `--sakura-danger` | Alerts, badges, progress, errors. `bg-*-soft` tints are mixed from them |
| `--sakura-badge`, `--sakura-badge-foreground` | Neutral badge |
| `--sakura-band`, `--sakura-band-foreground`, `--sakura-band-muted`, `--sakura-band-border` | The dark strip: hero, page titles, footer |
| `--sakura-shadow-color*` | `shadow-card` and `shadow-lift` |
| `--sakura-primary-end` | End of the brand gradient (`bg-brand`), which starts at `--sakura-primary` |
| `--sakura-accent` | Warm glow in the hero and footer bands |
| `--sakura-radius` | Corner radius of every `rounded-sm` element |

- **Fonts**: change the `next/font/google` imports in `src/app/[locale]/layout.tsx` (keep the `--font-latin` / `--font-display` (headings) / `--font-arabic` variables).
  Also change the two font names in the `:lang(ar)` rule of `globals.css`, so Arabic text uses the Arabic font.
- **Gradients are optional**: set `GRADIENTS` to `false` in `src/lib/site.ts` for plain colors everywhere, or put
  `data-gradients="off"` on any wrapper to make only that part plain. The `plain:` variant styles that case.
- **Default mode**: the site follows the system until the visitor uses the toggle. To force one mode, set `color-scheme: light`
  (or `dark`) in `:root` and remove `ThemeToggle` from `Header`.
- **A new token**: add `--name: light-dark(…, …)` in `:root`, then `--color-name: var(--name)` in `@theme inline` to get
  `bg-name` / `text-name` / `border-name` classes.
- **Print** always uses the light values; the band turns white so pages print without a dark background.
- Check contrast after changing `--sakura-primary`: `--sakura-primary-foreground` must stay readable on it and on `--sakura-primary-end`, in light and dark.

## Text and content

**UI text**: add the key to `src/messages/en.json` and to the other languages you use, then:

```tsx
const t = useTranslations("contact");
t("title");
```

Keys are typed from `en.json`, so a typo is a build error. `npm run check:i18n` catches a key missing in another locale.
Client Components only get the namespaces passed to `NextIntlClientProvider` in `layout.tsx`: add yours there.

**Page content**: create `src/content/en/<page>.json` (and its translations), register the English one in `src/lib/content.ts`,
then `const content = await getContent("<page>")`.

**Choose the languages**: edit `LANGUAGES` in `src/lib/site.ts`. Any language code works (`"ja"`, `"zh"`, `"es"`, `"pt-BR"`…);
its name in the switch, its direction (RTL) and its Open Graph code are worked out for you. The first one is the default,
languages left out are not served, and with a single language the switch disappears from the header.

**Translate a language**: create `src/messages/<code>.json` (copy `en.json`) and, if needed, `src/content/<code>/<page>.json`.
English, French, Arabic, Japanese and Chinese are included. Anything missing shows in English, so keep the `en` files.

## API

| | Where | How |
|---|---|---|
| **SSG / SSR** (default) | Server Components, `generateStaticParams`, route handlers | Call a service from `src/lib/api/*.ts` |
| **CSR** | Client Components, for data that must be fresh in the browser | `useApi<T>("/path")`, or `browserApi()` for mutations |

The browser never calls the backend directly: it calls `/api/*` on the same domain, whose route handlers use the
server services. The backend URL and key stay private and there is no CORS setup.

**Add an endpoint**:

1. Add the shapes to `src/lib/api/types.ts`.
2. Add a service in `src/lib/api/<name>.ts` using `serverApi<T>(path, init)`. For data shared by everyone, cache it:
   ```ts
   export const getArticles = async () => {
     "use cache";
     cacheLife("hours");
     return serverApi<Article[]>("/articles");
   };
   ```
3. Use it from pages. If a Client Component needs it, add `src/app/api/<name>/route.ts`. For a POST,
   check `isSameOrigin(request)`, validate the body with the zod schema and rate-limit with `createRateLimiter`
   (see `app/api/contact/route.ts`).

`createRateLimiter` keeps counts in memory: fine for one instance; use Redis or the backend when running several.

## Forms

The pattern is in `organisms/ContactForm`:

1. Schema in `src/lib/forms/<name>.ts`. Error messages are **keys** (`"tooShort"`, `"email"`), not text.
2. `useForm({ resolver: zodResolver(schema) })`, show `t(\`errors.${key}\`)` through `FormField`.
3. The route handler parses the same schema with `safeParse`: never trust the browser.

## Rendering

With Cache Components, pages are static by default and prerendered for each locale (`generateStaticParams` in the layout).
Anything per request (cookies, headers, `searchParams`) must sit inside `<Suspense>` or call `connection()`.
Personal data must never go in a `"use cache"` function.

## Deploy

```bash
docker compose build && docker compose up -d
```

Build arguments (`API_URL`, `APP_ORIGIN`, `SITE_URL`, `SEO_INDEXING`…) are written into the build. Runtime secrets
(`SESSION_SECRET`, `API_KEY`) go in `.env.docker`. Put a company CA bundle in `CA_BUNDLE` if `npm ci` or the API needs it.
