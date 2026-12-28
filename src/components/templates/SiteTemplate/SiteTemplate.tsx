import type { ReactNode } from "react";

type SiteTemplateProps = {
  skipLabel: string;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
};

const SiteTemplate = ({ skipLabel, header, footer, children }: SiteTemplateProps) => (
  <div className="flex min-h-dvh flex-col print:min-h-0">
    <a href="#main" className="sr-only z-50 rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:start-4 focus:top-4">
      {skipLabel}
    </a>
    <div className="contents print:hidden">{header}</div>
    <main id="main" className="@container flex-1">
      {children}
    </main>
    <div className="contents print:hidden">{footer}</div>
  </div>
);

export default SiteTemplate;
