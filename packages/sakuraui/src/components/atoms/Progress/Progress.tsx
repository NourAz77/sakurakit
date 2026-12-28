import { cn } from "../../../cn";

export type ProgressTone = "primary" | "info" | "success" | "warning" | "danger";

type ProgressProps = {
  /** How far it is, from 0 to `max`. */
  value: number;
  /**
   * The value that means finished.
   * @default 100
   */
  max?: number;
  /** Text for screen readers. It is not shown. */
  label: string;
  /**
   * The color of the bar.
   * @default "primary"
   */
  tone?: ProgressTone;
  /**
   * Shows the percentage next to the bar.
   * @default false
   */
  showValue?: boolean;
  /** Extra CSS classes for the component. */
  className?: string;
};

const tones: Record<ProgressTone, string> = {
  primary: "bg-brand",
  info: "bg-info",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
};

/**
 * A progress bar.
 * @example
 * <Progress label="Upload" value={60} showValue />
 */
const Progress = ({ value, max = 100, label, tone = "primary", showValue = false, className }: ProgressProps) => {
  const percent = Math.round((Math.min(Math.max(value, 0), max) / max) * 100);

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        className="h-2 flex-1 overflow-hidden rounded-full bg-muted"
      >
        <div className={cn("h-full rounded-full transition-[width]", tones[tone])} style={{ width: `${percent}%` }} />
      </div>
      {showValue && <span className="w-10 text-end text-xs font-semibold tabular-nums text-muted-foreground">{percent}%</span>}
    </div>
  );
};

export default Progress;
