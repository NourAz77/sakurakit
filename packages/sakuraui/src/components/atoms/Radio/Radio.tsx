import type { InputHTMLAttributes } from "react";
import { cn } from "../../../cn";

type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/**
 * A radio button. Give the same `name` to every choice of a group.
 * @example
 * <Radio name="plan" value="monthly" />
 */
const Radio = ({ className, ...props }: RadioProps) => (
  <input type="radio" className={cn("size-4 shrink-0 accent-primary disabled:opacity-50", className)} {...props} />
);

export default Radio;
