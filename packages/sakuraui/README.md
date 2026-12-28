# <picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/NourAz77/sakurakit/main/brand/sakuraui-dark.svg"><img src="https://raw.githubusercontent.com/NourAz77/sakurakit/main/brand/sakuraui.svg" alt="SakuraUI" height="56"></picture>

40 React components with light and dark mode, right-to-left support and optional gradients.

- **Works with Next.js, Vite and any React app**, with or without Tailwind
- **Next.js version included**: it uses the real `next/image` and `next/link`
- **Stays out of your way**: the styles only apply to SakuraUI components, not to the rest of your page
- **One place for colors**: change a few CSS variables and every component follows
- **Autocomplete in your editor**: every component and option has a description, its default value and an example. TypeScript types are included

**Contents:** [Start](#start) · [Light and dark mode](#light-and-dark-mode) · [Your colors](#your-colors) · [Tailwind](#with-tailwind-css-4) · [Router links](#your-routers-links) · [Components](#components) · [Options](#options)

## Start

```bash
npm install @sakurakit/ui
```

Import the styles once, then use the components:

```jsx
import "@sakurakit/ui/styles.css";
import { Button, Card, Heading } from "@sakurakit/ui";

export const Welcome = () => (
  <Card>
    <Heading level={2}>Hello</Heading>
    <Button>Get started</Button>
  </Card>
);
```

In Next.js, import the components from `@sakurakit/ui/next` instead:

| Your app | Import from | Images | Links | Needs |
|---|---|---|---|---|
| React (Vite and others) | `@sakurakit/ui` | `<img>` | `<a>` | React 18 or later |
| Next.js | `@sakurakit/ui/next` | `next/image` | `next/link` | Next.js 15 or later |

The components are the same in both. Want a whole Next.js project instead of only components? See
[create-sakurakit](https://www.npmjs.com/package/create-sakurakit).

## Light and dark mode

Set `data-theme` on `<html>` to `light`, `dark` or `system`. Without it, the theme is light.
`ThemeToggle` switches between light and dark and remembers the choice in `localStorage`.

In Next.js, add `ThemeScript` to the root layout. It applies the saved theme before the page appears.

```jsx
import "@sakurakit/ui/styles.css";
import { ThemeScript } from "@sakurakit/ui/next";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript defaultTheme="system" />
      </head>
      <body className="sakura-page">{children}</body>
    </html>
  );
}
```

In Vite, put this in the `<head>` of `index.html` instead:

```html
<script>
  document.documentElement.dataset.theme = localStorage.getItem("sakura-theme") || "system";
</script>
```

- `className="sakura-page"` gives the page the theme's background and text color. It is optional.
- `<ThemeToggle label="Change theme" remember={false} />` saves nothing. `remember` can also be a function, for example one that checks if the visitor accepted cookies.
- `storageKey` changes the name used in `localStorage`. Give `ThemeScript` and `ThemeToggle` the same one.
- `ThemeScript` accepts a `nonce` for a strict Content Security Policy.

## Your colors

```css
:root {
  --sakura-primary: #2563eb;
  --sakura-primary-end: #7c3aed;
  --sakura-radius: 0.5rem;
}
```

Use `light-dark(#2563eb, #93c5fd)` to give each mode its own color. The main ones, all starting with `--sakura-`:
`background`, `surface`, `foreground`, `heading`, `muted`, `muted-foreground`, `border`, `input`, `primary`, `primary-hover`,
`primary-foreground`, `primary-end`, `accent`, `info`, `success`, `warning`, `danger`, `radius`, `font-heading`.

For plain colors without gradients, add `data-gradients="off"` to `<html>`.

## With Tailwind CSS 4

Import the styles in a layer, so that your own classes can change a component:

```css
@import "tailwindcss";
@import "@sakurakit/ui/styles.css" layer(components);
@import "@sakurakit/ui/tailwind.css";
```

The last line is optional. It adds the theme to Tailwind: `bg-primary`, `text-heading`, `border-border`, `bg-brand`, `shadow-card`,
and the `dark:` and `plain:` variants. It also makes `rounded-sm` follow `--sakura-radius`.

```jsx
<Button className="mt-4 rounded-full">Save</Button>
```

## Your router's links

Outside Next.js, links are normal `<a>` elements. To use a router, give `UIProvider` a component that accepts `href`:

```jsx
import { Link } from "react-router";
import { UIProvider } from "@sakurakit/ui";

const RouterLink = ({ href, ...props }) => <Link to={href} {...props} />;

export const App = ({ children }) => <UIProvider link={RouterLink}>{children}</UIProvider>;
```

## Components

### Actions

```tsx
<Button>Save</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="danger" loading>Delete</Button>
<LinkButton href="/about" variant="ghost">About</LinkButton>
<Dropdown label="Menu" items={[{ label: "Profile", href: "/profile" }, { label: "Sign out", href: "/logout", divider: true }]} />
<ThemeToggle label="Change theme" />
```

`buttonClasses(variant, size)` returns the same classes for your own element.

### Forms

```tsx
<FormField label="Name" htmlFor="name" required error="This field is too short.">
  <Input id="name" invalid />
</FormField>
<Label htmlFor="message">Message</Label>
<Textarea id="message" rows={4} />
<Select aria-label="Size" defaultValue="m">
  <option value="s">Small</option>
  <option value="m">Medium</option>
</Select>
<Checkbox aria-label="I agree" defaultChecked />
<Radio aria-label="Monthly" name="plan" />
<Switch aria-label="Notifications" />
```

### Text and layout

```tsx
<Container>
  <SectionTitle eyebrow="New" title="Features" subtitle="Everything you need" />
  <Heading level={2} size="lg">Title</Heading>
  <Text tone="muted" size="sm">Some text</Text>
  <Card as="article">Content</Card>
  <Band glow>Colored section</Band>
  <Note>Good to know</Note>
  <EmailLink email="hello@example.com" />
</Container>
```

### Status

```tsx
<Badge tone="success">Paid</Badge>
<Tag onRemove={() => {}} removeLabel="Remove">React</Tag>
<Alert tone="warning">Your trial ends soon.</Alert>
<Progress label="Upload" value={60} showValue />
<Spinner size="sm" />
<EmptyState icon="inbox" title="No messages" action={<Button>Write one</Button>} />
```

### Pictures

```tsx
<Avatar name="Mia Stone" />
<Avatar name="Leo Park" src="/leo.png" size="lg" />
<Logo src="/logo.svg" darkSrc="/logo-dark.svg" alt="Company" width={120} height={40} />
<Icon name="search" label="Search" />
```

`iconNames` lists every icon.

### Navigation

```tsx
<NavMenu label="Main" pathname="/about" items={[{ label: "Home", href: "/" }, { label: "About", href: "/about" }]} />
<Breadcrumbs label="Path" items={[{ label: "Home", href: "/" }, { label: "About" }]} />
<Pagination page={2} totalPages={9} href={(page) => `/news/${page}`} label="Pages" previousLabel="Previous" nextLabel="Next" />
<StepIndicator label="Progress" steps={["Cart", "Payment", "Done"]} current={1} />
<Tabs label="Details" items={[{ id: "one", label: "One", content: "First" }, { id: "two", label: "Two", content: "Second" }]} />
```

### Content and windows

`Modal` and `ConfirmDialog` need state, so the parent must be a client component in Next.js. So do event handlers.

```tsx
<Accordion defaultOpen={0} items={[{ title: "Question", content: "Answer" }]} />
<DataTable
  columns={[{ key: "name", header: "Name", cell: (row) => row.name }]}
  rows={[{ name: "Tea" }, { name: "Cake" }]}
  rowKey={(row) => row.name}
  striped
/>
<Tooltip text="Copy to clipboard"><Button>Copy</Button></Tooltip>
<Modal open={open} title="Hello" closeLabel="Close" onClose={() => setOpen(false)}>Content</Modal>
<ConfirmDialog
  open={open}
  title="Delete this file?"
  confirmLabel="Delete"
  cancelLabel="Cancel"
  onConfirm={() => setOpen(false)}
  onCancel={() => setOpen(false)}
>
  This cannot be undone.
</ConfirmDialog>
```

## Options

Form elements and `Button` also accept every normal HTML attribute, such as `disabled`, `onChange` or `placeholder`.
Text always comes from you, including labels for screen readers, so the components work in any language.

| Component | Options |
|---|---|
| `Accordion` | `items`, `exclusive`, `defaultOpen` |
| `Alert` | `tone`: `info` `success` `warning` `danger` |
| `Avatar` | `name`, `src`, `size`: `sm` `md` `lg` |
| `Badge` | `tone`: `neutral` `primary` `info` `success` `warning` `danger` |
| `Band` | `as`, `bleed`, `glow` |
| `Breadcrumbs` | `label`, `items` |
| `Button` | `variant`: `primary` `secondary` `ghost` `danger`, `size`: `sm` `md` `lg`, `loading` |
| `Card` | `as`: `div` `article` `section` `li` `fieldset` |
| `ConfirmDialog` | `open`, `title`, `confirmLabel`, `cancelLabel`, `onConfirm`, `onCancel` |
| `DataTable` | `columns`, `rows`, `rowKey`, `caption`, `striped` |
| `Dropdown` | `label`, `items`, `variant`, `align`: `start` `end` |
| `EmailLink` | `email` |
| `EmptyState` | `title`, `icon`, `action` |
| `FormField` | `label`, `htmlFor`, `required`, `hint`, `error` |
| `Heading` | `level`: `1` to `4`, `size`: `xl` `lg` `md` `sm`, `id` |
| `Icon` | `name`, `size`, `label` |
| `Input`, `Select`, `Textarea` | `invalid` |
| `Label` | `required` |
| `LinkButton` | `href`, and the same `variant` and `size` as `Button` |
| `Logo` | `src`, `darkSrc`, `alt`, `width`, `height`, `priority` |
| `Modal` | `open`, `title`, `closeLabel`, `onClose`, `footer`, `size`: `sm` `md` `lg` |
| `NavMenu` | `label`, `items`, `pathname` |
| `Pagination` | `page`, `totalPages`, `href`, `label`, `previousLabel`, `nextLabel` |
| `Progress` | `value`, `max`, `label`, `tone`, `showValue` |
| `SectionTitle` | `title`, `eyebrow`, `subtitle`, `action` |
| `Spinner` | `size`: `sm` `md` `lg` |
| `StepIndicator` | `steps`, `current`, `label` |
| `Tabs` | `label`, `items`, `defaultTab` |
| `Tag` | `onRemove`, `removeLabel` |
| `Text` | `as`: `p` `span` `div`, `size`: `sm` `md` `lg`, `tone`: `default` `muted` `danger` `success` |
| `ThemeScript` | `defaultTheme`: `light` `dark` `system`, `storageKey`, `nonce` |
| `ThemeToggle` | `label`, `remember`, `storageKey` |
| `Tooltip` | `text`, `side`: `top` `bottom` |

`Checkbox`, `Radio` and `Switch` only take the normal HTML attributes. `Container` and `Note` only take `className` and content.

## Help

Found a problem or have an idea? [Open an issue](https://github.com/NourAz77/sakurakit/issues). Contributions are welcome.

## License

MIT
