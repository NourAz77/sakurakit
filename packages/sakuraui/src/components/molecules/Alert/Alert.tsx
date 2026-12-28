import type { ReactNode } from "react";
import { Icon, type IconName } from "../../atoms";
import { cn } from "../../../cn";

type AlertTone = "info" | "success" | "warning" | "danger";

type AlertProps = {
  /**
   * The color and the icon. `danger` is read out right away by screen readers.
   * @default "info"
   */
  tone?: AlertTone;
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

const tones: Record<AlertTone, { box: string; icon: string; name: IconName }> = {
  info: { box: "border-info/40 bg-info-soft", icon: "text-info", name: "alert" },
  success: { box: "border-success/40 bg-success-soft", icon: "text-success", name: "check" },
  warning: { box: "border-warning/50 bg-warning-soft", icon: "text-warning", name: "alert" },
  danger: { box: "border-danger/40 bg-danger-soft", icon: "text-danger", name: "alert" },
};

/**
 * A message box with an icon.
 * @example
 * <Alert tone="warning">Your trial ends soon.</Alert>
 */
const Alert = ({ tone = "info", className, children }: AlertProps) => (
  <div
    role={tone === "danger" ? "alert" : "status"}
    className={cn("flex items-start gap-2 rounded-sm border px-4 py-3 text-sm text-foreground", tones[tone].box, className)}
  >
    <Icon name={tones[tone].name} size={18} className={cn("mt-px", tones[tone].icon)} />
    <div className="flex-1">{children}</div>
  </div>
);

export default Alert;
