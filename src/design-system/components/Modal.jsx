"use client";

import { Button } from "./Button";

export function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return (
    <div className="ds-overlay" role="dialog" aria-modal="true" aria-label={title || "Dialog"}>
      <div className="ds-modal">
        <div className="d-flex justify-between align-center mb-4">
          <h3 className="m-0 text-lg">{title}</h3>
          <Button variant="ghost" onClick={onClose} aria-label="Close modal">
            x
          </Button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
}

