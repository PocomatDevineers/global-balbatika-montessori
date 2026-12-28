import type { HTMLAttributes } from "react";

export function Paragraph({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={`text-base leading-7 text-[var(--text-secondary)] ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}