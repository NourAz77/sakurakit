"use client";

import { useState } from "react";
import { Alert, Button, ConfirmDialog, Dropdown, type DropdownItem, Icon, Modal, Tooltip } from "@sakurakit/ui/next";

type OverlaysDemoProps = {
  content: {
    openModal: string;
    modalTitle: string;
    modalText: string;
    close: string;
    save: string;
    openConfirm: string;
    confirmTitle: string;
    confirmText: string;
    confirm: string;
    cancel: string;
    confirmed: string;
    dropdown: string;
    dropdownItems: DropdownItem[];
    tooltipTrigger: string;
    tooltip: string;
  };
};

const OverlaysDemo = ({ content }: OverlaysDemoProps) => {
  const [modal, setModal] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [deleted, setDeleted] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => setModal(true)}>{content.openModal}</Button>
        <Button
          variant="danger"
          onClick={() => {
            setDeleted(false);
            setConfirm(true);
          }}
        >
          <Icon name="trash" size={16} />
          {content.openConfirm}
        </Button>
        <Dropdown label={content.dropdown} items={content.dropdownItems} />
        <Tooltip text={content.tooltip}>
          <Button variant="ghost">{content.tooltipTrigger}</Button>
        </Tooltip>
      </div>
      <div aria-live="polite">{deleted && <Alert tone="success">{content.confirmed}</Alert>}</div>
      <Modal
        open={modal}
        title={content.modalTitle}
        closeLabel={content.close}
        onClose={() => setModal(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(false)}>
              {content.close}
            </Button>
            <Button onClick={() => setModal(false)}>{content.save}</Button>
          </>
        }
      >
        <p>{content.modalText}</p>
      </Modal>
      <ConfirmDialog
        open={confirm}
        title={content.confirmTitle}
        confirmLabel={content.confirm}
        cancelLabel={content.cancel}
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false);
          setDeleted(true);
        }}
      >
        <p>{content.confirmText}</p>
      </ConfirmDialog>
    </>
  );
};

export default OverlaysDemo;
