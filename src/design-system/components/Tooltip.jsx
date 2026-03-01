export function Tooltip({ content, children }) {
  return (
    <span className="ds-tooltip-wrap">
      {children}
      <span className="ds-tooltip">{content}</span>
    </span>
  );
}

