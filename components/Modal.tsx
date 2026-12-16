"use client";

import { useEffect, useRef } from "react";
import CloseIcon from "./icons/CloseIcon";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string; // 스크린리더용 이름
  closeLabel: string;
  children: React.ReactNode;
};

export default function Modal({
  open,
  onClose,
  title,
  closeLabel,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, [open]);

  return (
    <div
      className="modal"
      data-open={open}
      inert={!open}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // 백드롭을 직접 눌렀을 때만
      }}
    >
      <div
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={panelRef}
      >
        <div className="header">
          <h3>{title}</h3>
          <button
            type="button"
            className="close"
            onClick={onClose}
            aria-label={closeLabel}
          >
            <CloseIcon />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}