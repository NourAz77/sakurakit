import type { InputHTMLAttributes } from "react";
import { cn } from "../../../cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  /**
   * Shows the field as wrong, with a red border.
   * @default false
   */
  invalid?: boolean;
};

/**
 * A text field. Accepts every normal `input` attribute.
 * @example
 * <Input type="email" placeholder="you@example.com" />
 */
const Input = ({ invalid = false, className, ...props }: InputProps) => (
  <input
    aria-invalid={invalid || undefined}
    className={cn(
      "h-10 w-full rounded-sm border border-input bg-surface px-3 text-foreground placeholder:text-muted-foreground",
      "focus:border-primary focus:outline-2 focus:outline-primary/30",
      "disabled:cursor-not-allowed disabled:opacity-50",
      invalid && "border-danger focus:border-danger focus:outline-danger/30",
      className,
    )}
    {...props}
  />
);

export default Input;
