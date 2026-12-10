import { useEffect, useId, useRef, type ReactNode } from 'react';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/**
 * Thin wrapper around the native <dialog>: showModal() gives us focus trapping,
 * an inert background, Escape-to-close and focus restoration for free.
 */
export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      className="m-auto w-[calc(100%-32px)] max-w-md rounded-lg bg-white p-6 text-blue-gray-900 shadow-card backdrop:bg-blue-gray-900/40 sm:p-8"
    >
      <h2 id={titleId} className="font-display text-xl font-medium sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
      <button
        type="button"
        onClick={onClose}
        className="mt-6 h-14 w-full cursor-pointer rounded-full bg-brand-primary font-semibold text-white hover:opacity-90"
      >
        Done
      </button>
    </dialog>
  );
}
