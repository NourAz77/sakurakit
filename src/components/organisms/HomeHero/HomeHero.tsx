import { Avatar, Badge, Band, buttonClasses, Container, Heading, Icon, LinkButton, Progress, Switch } from "@sakurakit/ui/next";
import type { HomeContent } from "@/lib/content";

type HomeHeroProps = {
  content: HomeContent["hero"];
  sections: HomeContent["sections"];
};

const HomeHero = ({ content, sections: { data, forms } }: HomeHeroProps) => (
  <Band as="section" glow>
    <Container className="grid items-center gap-14 py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:py-28">
      <div className="flex flex-col items-start gap-6">
        <Badge className="border border-band-border bg-band-foreground/10 px-3 py-1 text-band-foreground">{content.badge}</Badge>
        <Heading level={1} className="text-band-foreground lg:text-6xl">
          {content.title}
        </Heading>
        <p className="max-w-xl text-lg text-band-muted">{content.text}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#buttons" className={buttonClasses("secondary", "lg", "border-transparent bg-band-foreground text-band hover:border-transparent hover:bg-band-foreground/90 hover:text-band")}>
            {content.primaryCta}
            <Icon name="arrow" size={16} />
          </a>
          <a href="#guides" className={buttonClasses("ghost", "lg", "border border-band-foreground/25 text-band-foreground hover:bg-band-foreground/10")}>
            {content.tertiaryCta}
          </a>
          <LinkButton href="/contact" size="lg" variant="ghost" className="text-band-foreground hover:bg-band-foreground/10">
            {content.secondaryCta}
          </LinkButton>
        </div>
      </div>

      <div aria-hidden inert className="hidden flex-col gap-4 lg:flex print:hidden">
        <div className="rounded-3xl bg-surface p-6 text-foreground shadow-lift">
          <p className="mb-5 font-heading text-lg font-semibold text-heading">{data.caption}</p>
          <ul className="flex flex-col gap-5">
            {data.rows.slice(0, 3).map((row) => (
              <li key={row.id} className="flex items-center gap-3">
                <Avatar name={row.name} />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="truncate text-sm font-semibold text-heading">{row.name}</span>
                    <span className="shrink-0 text-xs text-muted-foreground">{row.role}</span>
                  </span>
                  <Progress value={row.progress} label={data.progressLabel} showValue />
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="ms-12 flex items-center justify-between gap-4 rounded-2xl bg-surface px-5 py-4 text-sm font-medium text-heading shadow-lift">
          {forms.labels.notifications}
          <Switch defaultChecked tabIndex={-1} />
        </div>
      </div>
    </Container>
  </Band>
);

export default HomeHero;
