import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
}

export function Card({
  children,
  hover = true,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`cartoon-card rounded-[2rem] bg-[var(--background)] p-6 ${
        hover ? "" : "hover:transform-none hover:shadow-[0_8px_24px_-8px_color-mix(in_srgb,var(--primary)_25%,transparent)]"
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}