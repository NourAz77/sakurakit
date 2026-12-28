import type { LabelHTMLAttributes } from "react";
import { cn } from "../../../cn";

type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  /**
   * Adds a red star. It does not make the field required by itself.
   * @default false
   */
  required?: boolean;
};

/**
 * The label of a form field. `FormField` already includes one.
 * @example
 * <Label htmlFor="email" required>E-mail</Label>
 */
const Label = ({ required = false, className, children, ...props }: LabelProps) => (
  <label className={cn("text-sm font-medium text-foreground", className)} {...props}>
    {children}
    {required && (
      <span aria-hidden className="ms-0.5 text-danger">
        *
      </span>
    )}
  </label>
);

export default Label;
