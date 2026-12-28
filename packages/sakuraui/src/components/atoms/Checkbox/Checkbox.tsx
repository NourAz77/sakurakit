import type { InputHTMLAttributes } from "react";
import { cn } from "../../../cn";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

/**
 * A checkbox. Accepts every normal `input` attribute except `type`.
 * @example
 * <Checkbox name="terms" defaultChecked />
 */
const Checkbox = ({ className, ...props }: CheckboxProps) => (
  <input type="checkbox" className={cn("size-4 shrink-0 rounded-sm accent-primary", className)} {...props} />
);

export default Checkbox;
