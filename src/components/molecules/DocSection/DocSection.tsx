import type { ReactNode } from "react";
import { Heading, Text } from "@sakurakit/ui/next";

type DocSectionProps = {
  id: string;
  title: string;
  description: string;
  code: string;
  codeLabel: string;
  children: ReactNode;
};

const DocSection = ({ id, title, description, code, codeLabel, children }: DocSectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-32 flex-col gap-4">
    <div className="flex flex-col gap-2">
      <Heading level={2} size="md" id={`${id}-title`}>
        <a href={`#${id}`} className="group inline-flex items-center gap-2">
          {title}
          <span aria-hidden className="text-primary opacity-0 transition-opacity group-hover:opacity-100">
            #
          </span>
        </a>
      </Heading>
      <Text tone="muted" className="max-w-3xl">
        {description}
      </Text>
    </div>
    <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
      <div className="flex flex-col gap-6 p-5 sm:p-8">{children}</div>
      <div className="border-t border-border bg-muted">
        <span className="block px-4 pt-3 text-xs font-semibold text-muted-foreground">{codeLabel}</span>
        <pre dir="ltr" className="overflow-x-auto px-4 pt-2 pb-4 text-start text-[13px] leading-relaxed text-heading">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  </section>
);

export default DocSection;
