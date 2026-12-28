import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../../cn";

type TextProps = HTMLAttributes<HTMLElement> & {
  /**
   * The HTML element to use.
   * @default "p"
   */
  as?: "p" | "span" | "div";
  /**
   * The text size.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * The text color.
   * @default "default"
   */
  tone?: "default" | "muted" | "danger" | "success";
  children: ReactNode;
};

const sizes = { sm: "text-sm", md: "text-base", lg: "text-lg" };

const tones = {
  default: "text-foreground",
  muted: "text-muted-foreground",
  danger: "text-danger",
  success: "text-success",
};

/**
 * A paragraph or a piece of text.
 * @example
 * <Text tone="muted" size="sm">Last updated today</Text>
 */
const Text = ({ as: Tag = "p", size = "md", tone = "default", className, children, ...props }: TextProps) => (
  <Tag className={cn(sizes[size], tones[tone], className)} {...props}>
    {children}
  </Tag>
);

export default Text;
