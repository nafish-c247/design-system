export function Sidebar({ items = [] }) {
  return (
    <aside className="ds-sidebar p-4">
      <nav className="d-grid gap-2">
        {items.map((item) => (
          <a key={item.href} href={item.href} className="p-2" style={{ borderRadius: "var(--ds-radius-sm)" }}>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}

