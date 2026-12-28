import type { ReactNode } from "react";
import { cn } from "../../../cn";

type CardProps = {
  /**
   * The HTML element to use.
   * @default "div"
   */
  as?: "div" | "article" | "section" | "li" | "fieldset";
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * A box with a border and a shadow that groups content.
 * @example
 * <Card as="article">Content</Card>
 */
const Card = ({ as: Tag = "div", className, children }: CardProps) => (
  <Tag className={cn("rounded-2xl border border-border bg-surface p-6 text-foreground shadow-card", className)}>{children}</Tag>
);

export default Card;
