import type { SelectHTMLAttributes } from "react";
import { cn } from "../../../cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  /**
   * Shows the field as wrong, with a red border.
   * @default false
   */
  invalid?: boolean;
};

/**
 * A list to choose from. Accepts every normal `select` attribute.
 * @example
 * <Select defaultValue="m">
 *   <option value="s">Small</option>
 *   <option value="m">Medium</option>
 * </Select>
 */
const Select = ({ invalid = false, className, children, ...props }: SelectProps) => (
  <select
    aria-invalid={invalid || undefined}
    className={cn(
      "h-10 w-full rounded-sm border border-input bg-surface px-3 text-foreground",
      "focus:border-primary focus:outline-2 focus:outline-primary/30",
      invalid && "border-danger",
      className,
    )}
    {...props}
  >
    {children}
  </select>
);

export default Select;
