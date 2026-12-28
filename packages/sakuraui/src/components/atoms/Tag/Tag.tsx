import type { ReactNode } from "react";
import { cn } from "../../../cn";
import Icon from "../Icon";

type TagProps = {
  /** Called when the remove button is clicked. Without it, there is no button. */
  onRemove?: () => void;
  /** Text of the remove button for screen readers. Needed with `onRemove`. */
  removeLabel?: string;
  /** Extra CSS classes for the component. */
  className?: string;
  children: ReactNode;
};

/**
 * A small tag, with an optional button to remove it.
 * @example
 * <Tag onRemove={() => remove(id)} removeLabel="Remove React">React</Tag>
 */
const Tag = ({ onRemove, removeLabel, className, children }: TagProps) => (
  <span
    className={cn(
      "inline-flex max-w-full items-center gap-1 rounded-sm bg-primary-soft py-1 ps-2 pe-1 text-xs font-semibold text-heading",
      !onRemove && "pe-2",
      className,
    )}
  >
    <span className="truncate">{children}</span>
    {onRemove && (
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="grid size-5 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors hover:bg-primary/20 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        <Icon name="close" size={12} />
      </button>
    )}
  </span>
);

export default Tag;
