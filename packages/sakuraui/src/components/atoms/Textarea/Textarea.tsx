import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../../cn";

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  /**
   * Shows the field as wrong, with a red border.
   * @default false
   */
  invalid?: boolean;
};

/**
 * A text field with several lines. Accepts every normal `textarea` attribute.
 * @example
 * <Textarea rows={4} />
 */
const Textarea = ({ invalid = false, rows = 5, className, ...props }: TextareaProps) => (
  <textarea
    rows={rows}
    aria-invalid={invalid || undefined}
    className={cn(
      "w-full rounded-sm border border-input bg-surface px-3 py-2 text-foreground placeholder:text-muted-foreground",
      "focus:border-primary focus:outline-2 focus:outline-primary/30",
      "disabled:cursor-not-allowed disabled:opacity-50",
      invalid && "border-danger focus:border-danger focus:outline-danger/30",
      className,
    )}
    {...props}
  />
);

export default Textarea;
