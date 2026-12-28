import type { ReactNode } from "react";
import { cn } from "../../../cn";

type BandProps = {
  /**
   * The HTML element to use.
   * @default "div"
   */
  as?: "div" | "section" | "header";
  /**
   * Stretches the band to the full width of the nearest parent that has `container-type: inline-size`.
   * @default false
   */
  bleed?: boolean;
  /**
   * Adds a colored glow in the background. Hidden when gradients are off.
   * @default false
   */
  glow?: boolean;
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * A dark, colored section for a page header or a highlight.
 * @example
 * <Band as="section" glow>
 *   <Heading level={1}>Welcome</Heading>
 * </Band>
 */
const Band = ({ as: Tag = "div", bleed = false, glow = false, className, children }: BandProps) => (
  <Tag className={cn("relative overflow-hidden bg-band text-band-foreground", bleed && "ms-[calc(50%-50cqw)] w-[100cqw]", className)}>
    {glow && <span aria-hidden className="sakura-band-glow pointer-events-none absolute inset-0" />}
    <div className="relative">{children}</div>
  </Tag>
);

export default Band;
