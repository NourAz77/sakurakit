import type { ReactNode } from "react";
import { cn } from "../../../cn";

export type BadgeTone = "neutral" | "primary" | "info" | "success" | "warning" | "danger";

type BadgeProps = {
  /**
   * The color, which should match the meaning.
   * @default "neutral"
   */
  tone?: BadgeTone;
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

const tones: Record<BadgeTone, string> = {
  neutral: "bg-badge text-badge-foreground",
  primary: "bg-brand text-primary-foreground",
  info: "bg-info-soft text-heading ring-1 ring-inset ring-info/35",
  success: "bg-success-soft text-heading ring-1 ring-inset ring-success/35",
  warning: "bg-warning-soft text-heading ring-1 ring-inset ring-warning/35",
  danger: "bg-danger-soft text-heading ring-1 ring-inset ring-danger/35",
};

/**
 * A small colored label, for example for a status.
 * @example
 * <Badge tone="success">Paid</Badge>
 */
const Badge = ({ tone = "neutral", className, children }: BadgeProps) => (
  <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone], className)}>
    {children}
  </span>
);

export default Badge;
