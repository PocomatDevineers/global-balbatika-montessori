import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface DropDownProps {
  label: string;
  children: ReactNode;
}

export function DropDown({ label, children }: DropDownProps) {
  return (
    <details className="group relative">
      <summary className="cartoon-btn flex cursor-pointer list-none items-center justify-between gap-3 rounded-full bg-[var(--background)] px-5 py-3 text-sm font-extrabold text-[var(--foreground)]">
        {label}
        <ChevronDown
          size={17}
          className="transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="absolute left-0 top-full z-30 mt-3 min-w-full rounded-2xl border-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] p-2 shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--primary)_28%,transparent)]">
        {children}
      </div>
    </details>
  );
}