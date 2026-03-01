export function Badge({ tone = "primary", children }) {
  const styles = {
    primary: { background: "color-mix(in srgb, var(--ds-color-primary) 12%, transparent)", color: "var(--ds-color-primary)" },
    success: { background: "color-mix(in srgb, var(--ds-color-success) 12%, transparent)", color: "var(--ds-color-success)" },
    warning: { background: "color-mix(in srgb, var(--ds-color-warning) 12%, transparent)", color: "var(--ds-color-warning)" },
    danger: { background: "color-mix(in srgb, var(--ds-color-danger) 12%, transparent)", color: "var(--ds-color-danger)" },
  };
  return (
    <span className="ds-badge" style={styles[tone] || styles.primary}>
      {children}
    </span>
  );
}

