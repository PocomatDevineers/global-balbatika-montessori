"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Teachers", href: "/teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Notice", href: "/notice" },
  { label: "Contact", href: "/contact" },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="cartoon-btn rounded-2xl bg-[var(--highlight)] p-2 text-[var(--foreground)]"
      >
        {open ? <X size={25} /> : <Menu size={25} />}
      </button>

      {open && (
        <div className="animate-pop-in absolute left-0 right-0 top-full z-50 border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] p-5 shadow-[0_12px_28px_-10px_color-mix(in_srgb,var(--primary)_25%,transparent)]">
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                  pathname === link.href
                    ? "bg-[var(--highlight)] text-[var(--foreground)]"
                    : "text-[var(--text-secondary)] hover:bg-[var(--surface)]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="cartoon-btn mt-2 rounded-full bg-[var(--primary)] px-5 py-3 text-center text-sm font-extrabold text-white"
            >
              Enroll Now
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}