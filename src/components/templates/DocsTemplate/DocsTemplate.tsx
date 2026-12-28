import type { ReactNode } from "react";
import { Container } from "@sakurakit/ui/next";

type DocsTemplateProps = {
  sidebar: ReactNode;
  children: ReactNode;
};

const DocsTemplate = ({ sidebar, children }: DocsTemplateProps) => (
  <Container className="grid gap-10 py-16 lg:grid-cols-[13rem_minmax(0,1fr)]">
    <aside className="hidden lg:block">
      <div className="sticky top-32 max-h-[calc(100dvh-9rem)] overflow-y-auto pb-6">{sidebar}</div>
    </aside>
    <div className="flex min-w-0 flex-col gap-16">{children}</div>
  </Container>
);

export default DocsTemplate;
