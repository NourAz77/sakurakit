import type { InputHTMLAttributes } from "react";
import { cn } from "../../../cn";

type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "role">;

/**
 * An on/off switch. Accepts every normal `input` attribute except `type` and `role`.
 * @example
 * <Switch name="notifications" defaultChecked />
 */
const Switch = ({ className, ...props }: SwitchProps) => (
  <input
    type="checkbox"
    role="switch"
    className={cn(
      "relative h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-input transition-colors",
      "before:absolute before:start-0.5 before:top-0.5 before:size-4 before:rounded-full before:bg-surface before:shadow-sm before:transition-transform",
      "checked:bg-primary checked:before:translate-x-4 rtl:checked:before:-translate-x-4",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
  />
);

export default Switch;
