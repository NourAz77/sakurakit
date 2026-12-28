import { Card, Heading, Icon, Text } from "@sakurakit/ui/next";
import { DocSection } from "@/components/molecules";
import type { HomeContent } from "@/lib/content";

type ThemeContent = HomeContent["guides"]["theming"];
type TokenKey = keyof ThemeContent["tokens"];

type ThemeGuideProps = {
  id: string;
  content: ThemeContent;
  codeLabel: string;
};

const swatches: Record<TokenKey, { token: string; className: string }> = {
  primary: { token: "--sakura-primary", className: "bg-primary" },
  primaryHover: { token: "--sakura-primary-hover", className: "bg-primary-hover" },
  primarySoft: { token: "bg-primary-soft", className: "bg-primary-soft" },
  background: { token: "--sakura-background", className: "bg-background" },
  surface: { token: "--sakura-surface", className: "bg-surface" },
  heading: { token: "--sakura-heading", className: "bg-heading" },
  foreground: { token: "--sakura-foreground", className: "bg-foreground" },
  mutedForeground: { token: "--sakura-muted-foreground", className: "bg-muted-foreground" },
  muted: { token: "--sakura-muted", className: "bg-muted" },
  border: { token: "--sakura-border", className: "bg-border" },
  input: { token: "--sakura-input", className: "bg-input" },
  band: { token: "--sakura-band", className: "bg-band" },
  info: { token: "--sakura-info", className: "bg-info" },
  success: { token: "--sakura-success", className: "bg-success" },
  warning: { token: "--sakura-warning", className: "bg-warning" },
  danger: { token: "--sakura-danger", className: "bg-danger" },
};

const CodeBlock = ({ code }: { code: string }) => (
  <pre dir="ltr" className="overflow-x-auto rounded-sm bg-muted px-4 py-3 text-start text-[13px] leading-relaxed text-heading">
    <code>{code}</code>
  </pre>
);

const SubTitle = ({ children }: { children: string }) => (
  <Heading level={3} size="sm">
    {children}
  </Heading>
);

const ThemeGuide = ({ id, content, codeLabel }: ThemeGuideProps) => (
  <DocSection id={id} title={content.title} description={content.description} code={content.code} codeLabel={codeLabel}>
    <div className="flex flex-col gap-3">
      <SubTitle>{content.swatchesTitle}</SubTitle>
      <Text size="sm" tone="muted">
        {content.swatchesText}
      </Text>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {(Object.keys(swatches) as TokenKey[]).map((key) => (
          <li key={key} className="flex flex-col overflow-hidden rounded-sm border border-border">
            <span aria-hidden className={`h-14 border-b border-border ${swatches[key].className}`} />
            <span className="flex flex-col gap-1 p-3">
              <code dir="ltr" className="text-start text-xs font-semibold text-heading">
                {swatches[key].token}
              </code>
              <span className="text-xs text-muted-foreground">{content.tokens[key]}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex flex-col gap-4">
      <SubTitle>{content.stepsTitle}</SubTitle>
      <ol className="flex flex-col gap-5">
        {content.steps.map((step, index) => (
          <li key={step.title} className="grid gap-3 sm:grid-cols-[2rem_minmax(0,1fr)]">
            <span className="grid size-8 place-items-center rounded-full bg-brand text-sm font-bold text-primary-foreground">{index + 1}</span>
            <div className="flex min-w-0 flex-col gap-2">
              <span className="font-semibold text-heading">{step.title}</span>
              <Text size="sm">{step.text}</Text>
              <CodeBlock code={step.code} />
            </div>
          </li>
        ))}
      </ol>
    </div>

    <div className="flex flex-col gap-4">
      <SubTitle>{content.recipesTitle}</SubTitle>
      <ul className="grid gap-4 md:grid-cols-2">
        {content.recipes.map((recipe) => (
          <Card as="li" key={recipe.title} className="flex flex-col gap-2 p-4 shadow-none">
            <span className="font-semibold text-heading">{recipe.title}</span>
            <Text size="sm" tone="muted" className="flex-1">
              {recipe.text}
            </Text>
            <CodeBlock code={recipe.code} />
          </Card>
        ))}
      </ul>
    </div>

    <div className="flex flex-col gap-3">
      <SubTitle>{content.rulesTitle}</SubTitle>
      <ul className="flex flex-col gap-3">
        {content.rules.map((rule) => (
          <li key={rule} className="flex items-start gap-3 text-sm">
            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-primary-hover">
              <Icon name="check" size={12} />
            </span>
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  </DocSection>
);

export default ThemeGuide;
