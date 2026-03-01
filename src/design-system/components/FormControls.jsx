export function Input({ label, ...props }) {
  return (
    <label className="d-grid gap-2">
      <span className="text-sm">{label}</span>
      <input className="ds-input" {...props} />
    </label>
  );
}

export function TextArea({ label, ...props }) {
  return (
    <label className="d-grid gap-2">
      <span className="text-sm">{label}</span>
      <textarea className="ds-textarea" rows={4} {...props} />
    </label>
  );
}

