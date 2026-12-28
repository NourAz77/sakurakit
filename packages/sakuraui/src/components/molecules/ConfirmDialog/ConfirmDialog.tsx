"use client";

import { type ReactNode, useEffect, useId, useRef } from "react";
import { Button, Heading, Icon } from "../../atoms";

type ConfirmDialogProps = {
  /** Shows or hides the window. */
  open: boolean;
  /** The question. */
  title: string;
  /** Text of the confirm button. */
  confirmLabel: string;
  /** Text of the cancel button. */
  cancelLabel: string;
  /** Called when the confirm button is clicked. Close the window yourself by changing `open`. */
  onConfirm: () => void;
  /** Called by the cancel button and the Escape key. Set `open` to false here. */
  onCancel: () => void;
  children: ReactNode;
};

/**
 * A window that asks to confirm an action. Needs state, so use it in a client component.
 * @example
 * <ConfirmDialog
 *   open={open}
 *   title="Delete this file?"
 *   confirmLabel="Delete"
 *   cancelLabel="Cancel"
 *   onConfirm={remove}
 *   onCancel={() => setOpen(false)}
 * >
 *   This cannot be undone.
 * </ConfirmDialog>
 */
const ConfirmDialog = ({ open, title, confirmLabel, cancelLabel, onConfirm, onCancel, children }: ConfirmDialogProps) => {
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
        onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-sm border border-border bg-surface p-0 text-foreground shadow-lift backdrop:bg-black/50"
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start gap-3">
          <Icon name="alert" size={22} className="mt-0.5 text-warning" />
          <Heading level={2} size="sm" id={titleId}>
            {title}
          </Heading>
        </div>
        <div className="flex flex-col gap-2 text-sm">{children}</div>
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onCancel} autoFocus>
            {cancelLabel}
          </Button>
          <Button onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </dialog>
  );
};

export default ConfirmDialog;
