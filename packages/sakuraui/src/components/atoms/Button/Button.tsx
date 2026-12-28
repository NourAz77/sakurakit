import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../cn";
import Spinner from "../Spinner";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-primary-foreground shadow-card hover:brightness-110 hover:shadow-lift",
  secondary: "border border-border bg-surface text-heading hover:border-primary hover:text-primary-hover",
  ghost: "text-foreground hover:bg-muted",
  danger: "text-danger hover:bg-danger-soft",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-5",
  lg: "h-12 px-7 text-base",
};

/**
 * The classes of a `Button`, to give another element the same look.
 * @example
 * <a href="/file.pdf" className={buttonClasses("secondary", "sm")}>Download</a>
 */
export const buttonClasses = (variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-sm font-semibold whitespace-nowrap transition duration-200 active:translate-y-px motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /**
   * The look. Use `primary` for the main action and `danger` for one that deletes something.
   * @default "primary"
   */
  variant?: ButtonVariant;
  /**
   * Height of the button: 32, 40 or 48 pixels.
   * @default "md"
   */
  size?: ButtonSize;
  /**
   * Shows a spinner and disables the button.
   * @default false
   */
  loading?: boolean;
  children: ReactNode;
};

/**
 * A button for an action. To go to another page, use `LinkButton`.
 * @example
 * <Button variant="secondary" onClick={save}>Save</Button>
 */
const Button = ({ variant, size, loading = false, disabled, className, type = "button", children, ...props }: ButtonProps) => (
  <button
    type={type}
    className={buttonClasses(variant, size, className)}
    disabled={loading || disabled}
    aria-busy={loading}
    {...props}
  >
    {loading && <Spinner size="sm" />}
    {children}
  </button>
);

export default Button;
