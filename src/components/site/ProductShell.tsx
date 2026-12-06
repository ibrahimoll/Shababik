"use client";

import { useRef, type ReactNode } from "react";

/**
 * A product card that opens a full-detail panel when tapped (photo, name or empty space;
 * the card's own buttons keep working). The panel sits outside the card so the compact
 * small-card styles don't shrink it.
 */
export function ProductShell({
  className,
  label,
  closeLabel,
  children,
  details,
}: {
  className: string;
  label: string;
  closeLabel: string;
  children: ReactNode;
  details: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <article className={className}>
        <button type="button" className="card-open" aria-label={label} onClick={() => dialog.current?.showModal()} />
        {children}
      </article>
      <dialog
        ref={dialog}
        className="pd"
        aria-label={label}
        // a tap on the dimmed backdrop (outside the panel) closes it
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="pd-inner">
          <button type="button" className="pd-close" aria-label={closeLabel} onClick={() => dialog.current?.close()}>
            ×
          </button>
          {details}
        </div>
      </dialog>
    </>
  );
}
