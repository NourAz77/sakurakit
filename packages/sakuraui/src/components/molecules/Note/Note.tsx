import type { ReactNode } from "react";
import { Icon } from "../../atoms";
import { cn } from "../../../cn";

type NoteProps = {
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * A quiet remark with an icon. For something important, use `Alert`.
 * @example
 * <Note>Prices include tax.</Note>
 */
const Note = ({ className, children }: NoteProps) => (
  <p className={cn("flex items-start gap-2 rounded-sm bg-muted px-3 py-2 text-sm text-muted-foreground", className)}>
    <Icon name="alert" size={16} className="mt-0.5 shrink-0 text-primary-hover" />
    <span>{children}</span>
  </p>
);

export default Note;
