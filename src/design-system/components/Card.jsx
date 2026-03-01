export function Card({ title, children, footer }) {
  return (
    <article className="ds-panel p-4">
      {title ? <h3 className="m-0 mb-3 text-lg">{title}</h3> : null}
      <div>{children}</div>
      {footer ? <footer className="mt-4">{footer}</footer> : null}
    </article>
  );
}

