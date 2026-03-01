"use client";

import { useState } from "react";
import { Button } from "./Button";

export function Alert({ tone = "primary", title, description, dismissible = false }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const map = {
    primary: { background: "color-mix(in srgb, var(--ds-color-primary) 14%, var(--ds-color-surface))", color: "var(--ds-color-primary)" },
    success: { background: "color-mix(in srgb, var(--ds-color-success) 14%, var(--ds-color-surface))", color: "var(--ds-color-success)" },
    warning: { background: "color-mix(in srgb, var(--ds-color-warning) 14%, var(--ds-color-surface))", color: "var(--ds-color-warning)" },
    danger: { background: "color-mix(in srgb, var(--ds-color-danger) 14%, var(--ds-color-surface))", color: "var(--ds-color-danger)" },
  };

  const style = map[tone] || map.primary;

  return (
    <div className="ds-alert d-flex justify-between align-center gap-3" style={{ background: style.background }}>
      <div>
        {title ? <strong style={{ color: style.color }}>{title}</strong> : null}
        {description ? <p className="m-0 text-sm text-muted">{description}</p> : null}
      </div>
      {dismissible ? (
        <Button variant="ghost" onClick={() => setVisible(false)} aria-label="Dismiss alert">
          Dismiss
        </Button>
      ) : null}
    </div>
  );
}

export function SweetAlert({ open, tone = "success", title, text, onConfirm, onCancel }) {
  if (!open) return null;
  const icon = tone === "danger" ? "!" : tone === "warning" ? "?" : "✓";
  const color = tone === "danger" ? "var(--ds-color-danger)" : tone === "warning" ? "var(--ds-color-warning)" : "var(--ds-color-success)";

  return (
    <div className="ds-overlay" role="alertdialog" aria-modal="true">
      <div className="ds-modal" style={{ width: "min(420px, 100%)", textAlign: "center" }}>
        <div
          className="mx-auto mb-4 d-flex align-center justify-center"
          style={{
            width: "56px",
            height: "56px",
            borderRadius: "999px",
            border: `2px solid ${color}`,
            color,
            fontSize: "1.25rem",
            fontWeight: 700,
          }}
        >
          {icon}
        </div>
        <h3 className="m-0 mb-2">{title}</h3>
        <p className="m-0 mb-4 text-muted">{text}</p>
        <div className="d-flex justify-center gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={onConfirm}>Confirm</Button>
        </div>
      </div>
    </div>
  );
}

