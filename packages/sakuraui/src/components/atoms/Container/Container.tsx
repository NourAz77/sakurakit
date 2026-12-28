import type { ReactNode } from "react";
import { cn } from "../../../cn";

type ContainerProps = {
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * Centers the content and limits its width to 72rem.
 * @example
 * <Container>Page content</Container>
 */
const Container = ({ className, children }: ContainerProps) => (
  <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>
);

export default Container;
