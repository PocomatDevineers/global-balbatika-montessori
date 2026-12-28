"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { MobileMenu } from "./MobileMenu";

const links = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "Teachers", href: "/teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Notice", href: "/notice" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)]/95 backdrop-blur-xl">
      <div className="container mx-auto flex h-20 items-center justify-between px-5">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Global Balbatika Montessori home"
        >
          <div className="animate-wiggle">
            <Image
              src="/images/logo.png"
              alt="Global Balbatika Montessori"
              width={52}
              height={52}
              priority
              className="h-12 w-12 object-contain"
            />
          </div>

          <div>
            <span className="block text-lg font-black leading-tight text-[var(--foreground)]">
              Global Balbatika
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--primary)]">
              Montessori
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href ||
                  pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm font-extrabold transition-all duration-200 ${
                  isActive
                    ? "bg-[var(--highlight)] text-[var(--foreground)] shadow-[0_4px_12px_-3px_color-mix(in_srgb,var(--primary)_30%,transparent)]"
                    : "text-[var(--text-secondary)] hover:-translate-y-0.5 hover:bg-[var(--surface)] hover:text-[var(--primary)]"
                }`}
              >
                {link.label}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--primary)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/contact"
          className="cartoon-btn hidden items-center gap-2 rounded-full bg-[var(--highlight)] px-5 py-3 text-sm font-extrabold text-[var(--foreground)] transition hover:bg-[var(--accent)] lg:inline-flex"
        >
          Enroll Now
          <ArrowUpRight size={16} />
        </Link>

        <MobileMenu />
      </div>
    </header>
  );
}