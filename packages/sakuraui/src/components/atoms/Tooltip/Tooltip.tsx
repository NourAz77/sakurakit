import type { ReactNode } from "react";
import { cn } from "../../../cn";

type TooltipProps = {
  /** The hint. Keep it short. */
  text: string;
  /**
   * Where the hint appears.
   * @default "top"
   */
  side?: "top" | "bottom";
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * A short hint that appears on hover or keyboard focus.
 * @example
 * <Tooltip text="Copy to clipboard">
 *   <Button>Copy</Button>
 * </Tooltip>
 */
const Tooltip = ({ text, side = "top", className, children }: TooltipProps) => (
  <span className={cn("group/tooltip relative inline-flex", className)}>
    {children}
    <span
      role="tooltip"
      className={cn(
        "pointer-events-none absolute start-1/2 z-50 w-max max-w-56 -translate-x-1/2 rounded-sm bg-heading px-2 py-1 text-xs text-surface opacity-0 shadow-lift transition-opacity rtl:translate-x-1/2",
        "group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100",
        side === "top" ? "bottom-full mb-2" : "top-full mt-2",
      )}
    >
      {text}
    </span>
  </span>
);

export default Tooltip;
