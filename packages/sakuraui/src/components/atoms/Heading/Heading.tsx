import type { ReactNode } from "react";
import { cn } from "../../../cn";

type HeadingProps = {
  /**
   * The HTML level: 1 gives `h1`, 2 gives `h2`…
   * @default 2
   */
  level?: 1 | 2 | 3 | 4;
  /** The id of the element, for example to link to it. */
  id?: string;
  /** The text size. Without it, the size follows the level: 1 is `xl`, 2 is `lg`, 3 is `md` and 4 is `sm`. */
  size?: "xl" | "lg" | "md" | "sm";
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

const sizes = {
  xl: "text-4xl sm:text-5xl font-bold tracking-tight",
  lg: "text-2xl sm:text-3xl font-bold tracking-tight",
  md: "text-xl font-semibold tracking-tight",
  sm: "text-lg font-semibold",
};

const defaultSize = { 1: "xl", 2: "lg", 3: "md", 4: "sm" } as const;

/**
 * A title, from `h1` to `h4`.
 * @example
 * <Heading level={1}>Welcome</Heading>
 */
const Heading = ({ level = 2, size, id, className, children }: HeadingProps) => {
  const Tag = `h${level}` as const;
  return <Tag id={id} className={cn("font-heading text-heading text-balance", sizes[size ?? defaultSize[level]], className)}>{children}</Tag>;
};

export default Heading;
