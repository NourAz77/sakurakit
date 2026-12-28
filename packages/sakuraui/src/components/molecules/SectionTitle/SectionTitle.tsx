import type { ReactNode } from "react";
import { Heading, Text } from "../../atoms";

type SectionTitleProps = {
  /** The title, shown as an `h2`. */
  title: string;
  /** Small colored text above the title. */
  eyebrow?: string;
  /** Text under the title. */
  subtitle?: string;
  /** A button or a link next to the title. */
  action?: ReactNode;
};

/**
 * The title of a section, with optional text around it.
 * @example
 * <SectionTitle eyebrow="New" title="Features" subtitle="Everything you need" />
 */
const SectionTitle = ({ title, eyebrow, subtitle, action }: SectionTitleProps) => (
  <div className="flex flex-wrap items-end justify-between gap-4">
    <div className="flex max-w-2xl flex-col gap-2">
      {eyebrow && <span className="text-sm font-semibold text-primary-hover">{eyebrow}</span>}
      <Heading level={2}>{title}</Heading>
      {subtitle && <Text tone="muted">{subtitle}</Text>}
    </div>
    {action}
  </div>
);

export default SectionTitle;
