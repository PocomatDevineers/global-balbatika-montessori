import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: { label: string; value: string }[];
}

export function Select({
  label,
  options,
  id,
  className = "",
  ...props
}: SelectProps) {
  const selectId = id ?? props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="mb-2 block text-sm font-extrabold text-[var(--foreground)]"
        >
          {label}
        </label>
      )}

      <select
        id={selectId}
        className={`min-h-12 w-full rounded-2xl border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] outline-none transition focus:border-[var(--secondary)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--secondary)_20%,transparent)] ${className}`}
        {...props}
      >
        <option value="">Select an option</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}