import type { ReactNode } from "react";
import { Icon, Text, type IconName } from "../../atoms";

type EmptyStateProps = {
  /**
   * The icon above the text.
   * @default "search"
   */
  icon?: IconName;
  /** The message. */
  title: string;
  /** A button or a link under the message. */
  action?: ReactNode;
};

/**
 * A message for when there is nothing to show.
 * @example
 * <EmptyState icon="inbox" title="No messages" action={<Button>Write one</Button>} />
 */
const EmptyState = ({ icon = "search", title, action }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-4 rounded-sm border border-dashed border-border px-6 py-12 text-center">
    <span className="grid size-12 place-items-center rounded-full bg-muted text-muted-foreground">
      <Icon name={icon} size={24} />
    </span>
    <Text tone="muted">{title}</Text>
    {action}
  </div>
);

export default EmptyState;
