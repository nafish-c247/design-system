export function SelectDropdown({ label, options = [], ...props }) {
  return (
    <label className="d-grid gap-2">
      <span className="text-sm">{label}</span>
      <select className="ds-select" {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

