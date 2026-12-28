import type { ReactNode } from "react";
import { useId } from "react";
import { Icon } from "../../atoms";
import { cn } from "../../../cn";

export type AccordionItem = {
  /** Text that is always visible. */
  title: string;
  /** What appears when the item is open. */
  content: ReactNode;
};

type AccordionProps = {
  /** The titles and their content. Each title must be different. */
  items: AccordionItem[];
  /**
   * Closes the open item when another one opens.
   * @default true
   */
  exclusive?: boolean;
  /** Position of the item that starts open. The first one is 0. */
  defaultOpen?: number;
  /** Extra CSS classes for the component. */
  className?: string;
};

/**
 * Titles that open to show their content. Works without JavaScript.
 * @example
 * <Accordion items={[{ title: "Question", content: "Answer" }]} />
 */
const Accordion = ({ items, exclusive = true, defaultOpen, className }: AccordionProps) => {
  const name = useId();

  return (
    <div className={cn("divide-y divide-border overflow-hidden rounded-sm border border-border bg-surface text-foreground", className)}>
      {items.map((item, index) => (
        <details key={item.title} name={exclusive ? name : undefined} open={index === defaultOpen} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-heading transition-colors hover:bg-muted group-open:bg-primary-soft [&::-webkit-details-marker]:hidden">
            {item.title}
            <Icon name="chevronDown" size={18} className="text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>
          <div className="px-5 py-4 text-sm">{item.content}</div>
        </details>
      ))}
    </div>
  );
};

export default Accordion;
