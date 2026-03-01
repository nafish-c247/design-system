export function Button({ variant = "primary", className = "", ...props }) {
  const variantClass =
    variant === "outline"
      ? "ds-button-outline"
      : variant === "ghost"
        ? "ds-button-ghost"
        : "ds-button-primary";
  return <button className={`ds-button ${variantClass} ${className}`.trim()} {...props} />;
}

