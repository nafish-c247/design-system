export function Navbar({ brand = "Design System", actions }) {
  return (
    <header className="ds-navbar">
      <div className="container py-2 d-flex justify-between align-center">
        <strong>{brand}</strong>
        <div className="d-flex align-center gap-2">{actions}</div>
      </div>
    </header>
  );
}

