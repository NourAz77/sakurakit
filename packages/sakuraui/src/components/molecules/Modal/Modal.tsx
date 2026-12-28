"use client";

import { type ReactNode, useEffect, useId, useRef } from "react";
import { Heading, Icon } from "../../atoms";
import { cn } from "../../../cn";

type ModalProps = {
  /** Shows or hides the window. */
  open: boolean;
  /** Title at the top of the window. */
  title: string;
  /** Text of the close button for screen readers. */
  closeLabel: string;
  /** Called when the visitor closes the window. Set `open` to false here. */
  onClose: () => void;
  /** Content at the bottom, usually buttons. */
  footer?: ReactNode;
  /**
   * Maximum width of the window.
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-3xl" };

/**
 * A window on top of the page. Needs state, so use it in a client component.
 * @example
 * <Modal open={open} title="Hello" closeLabel="Close" onClose={() => setOpen(false)}>
 *   Content
 * </Modal>
 */
const Modal = ({ open, title, closeLabel, onClose, footer, size = "md", children }: ModalProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cn("m-auto w-[calc(100%-2rem)] rounded-sm border border-border bg-surface p-0 text-foreground shadow-lift backdrop:bg-black/50", sizes[size])}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-4">
        <Heading level={2} size="sm" id={titleId}>
          {title}
        </Heading>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="grid size-8 place-items-center rounded-sm text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className="px-6 py-5 text-sm">{children}</div>
      {footer && <div className="flex flex-wrap justify-end gap-3 border-t border-border px-6 py-4">{footer}</div>}
    </dialog>
  );
};

export default Modal;
