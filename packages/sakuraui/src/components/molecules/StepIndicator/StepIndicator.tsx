import { Icon } from "../../atoms";
import { cn } from "../../../cn";

type StepIndicatorProps = {
  /** The names of the steps, in order. Each must be different. */
  steps: string[];
  /** Position of the current step. The first one is 0. */
  current: number;
  /** Name of the steps for screen readers. */
  label: string;
};

/**
 * Shows the steps of a process and where the visitor is.
 * @example
 * <StepIndicator label="Order" steps={["Cart", "Payment", "Done"]} current={1} />
 */
const StepIndicator = ({ steps, current, label }: StepIndicatorProps) => (
  <nav aria-label={label} className="relative overflow-x-auto">
    <ol className="flex min-w-max items-center gap-3 sm:min-w-0">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step} aria-current={active ? "step" : undefined} className="flex flex-1 items-center gap-3">
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border-2 text-sm font-bold",
                done && "border-transparent bg-brand text-primary-foreground",
                active && "border-primary bg-surface text-primary-hover",
                !done && !active && "border-border bg-surface text-muted-foreground",
              )}
            >
              {done ? <Icon name="check" size={14} /> : index + 1}
            </span>
            <span
              className={cn(
                "text-sm whitespace-nowrap",
                active ? "font-semibold text-heading" : done ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              <span aria-hidden className={cn("h-0.5 min-w-6 flex-1", done ? "bg-primary" : "bg-border")} />
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);

export default StepIndicator;
