import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function TextArea({
  label,
  error,
  id,
  className = "",
  ...props
}: TextAreaProps) {
  const textareaId = id ?? props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="mb-2 block text-sm font-extrabold text-[var(--foreground)]"
        >
          {label}
        </label>
      )}

      <textarea
        id={textareaId}
        className={`min-h-36 w-full resize-y rounded-2xl border-3 bg-[var(--background)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--secondary)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--secondary)_20%,transparent)] ${
          error
            ? "border-[var(--primary)]"
            : "border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
        } ${className}`}
        aria-invalid={Boolean(error)}
        {...props}
      />

      {error && (
        <p className="mt-1 text-xs font-bold text-[var(--primary)]">{error}</p>
      )}
    </div>
  );
}