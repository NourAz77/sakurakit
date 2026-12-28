import type { ReactNode } from "react";
import { Container, Heading } from "@sakurakit/ui/next";
import Breadcrumbs from "../Breadcrumbs";

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumbs?: { label: string; items: { href?: string; label: string }[] };
};

const PageHeader = ({ title, subtitle, actions, breadcrumbs }: PageHeaderProps) => (
  <div className="-mt-10 mb-10 ms-[calc(50%-50cqw)] w-[100cqw] border-b border-border bg-surface bg-linear-to-r from-surface via-surface to-primary-soft rtl:bg-linear-to-l plain:bg-none">
    <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-3">
        {breadcrumbs && <Breadcrumbs {...breadcrumbs} />}
        <Heading level={1} size="lg">
          {title}
        </Heading>
        {subtitle && <p className="max-w-2xl text-muted-foreground">{subtitle}</p>}
      </div>
      {actions}
    </Container>
  </div>
);

export default PageHeader;
