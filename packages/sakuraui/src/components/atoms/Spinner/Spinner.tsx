import { cn } from "../../../cn";

type SpinnerProps = {
  /**
   * Size of the circle: 16, 24 or 40 pixels.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /** Extra CSS classes for the component. */
  className?: string;
};

const sizes = { sm: "size-4", md: "size-6", lg: "size-10" };

/**
 * A spinning circle that shows something is loading.
 * @example
 * <Spinner size="sm" />
 */
const Spinner = ({ size = "md", className }: SpinnerProps) => (
  <span
    aria-hidden
    className={cn("inline-block animate-spin rounded-full border-2 border-current border-t-transparent", sizes[size], className)}
  />
);

export default Spinner;
