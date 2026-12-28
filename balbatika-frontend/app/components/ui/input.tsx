import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  wrapperClassName?: string;
}

export function Input({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  id,
  name,
  className = "",
  wrapperClassName = "",
  required,
  ...props
}: InputProps) {
  const inputId = id || name;
  const errorId = inputId ? `${inputId}-error` : undefined;
  const helperId = inputId ? `${inputId}-helper` : undefined;

  return (
    <div className={`w-full ${wrapperClassName}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-extrabold text-[var(--foreground)]"
        >
          {label}
          {required && <span className="ml-1 text-[var(--primary)]">*</span>}
        </label>
      )}

      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-[var(--text-secondary)]">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          name={name}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={
            [error && errorId, helperText && helperId]
              .filter(Boolean)
              .join(" ") || undefined
          }
          className={`min-h-12 w-full rounded-2xl border-3 bg-[var(--background)] px-4 py-3 text-sm font-semibold text-[var(--foreground)] outline-none transition-all placeholder:text-[var(--text-secondary)] focus:border-[var(--secondary)] focus:ring-4 focus:ring-[color-mix(in_srgb,var(--secondary)_20%,transparent)] disabled:cursor-not-allowed disabled:bg-[var(--surface)] disabled:text-[var(--text-secondary)] ${
            leftIcon ? "pl-11" : ""
          } ${rightIcon ? "pr-11" : ""} ${
            error
              ? "border-[var(--primary)]"
              : "border-[color-mix(in_srgb,var(--foreground)_12%,transparent)]"
          } ${className}`}
          {...props}
        />

        {rightIcon && (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[var(--text-secondary)]">
            {rightIcon}
          </span>
        )}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-bold text-[var(--primary)]">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="mt-1.5 text-xs text-[var(--text-secondary)]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}