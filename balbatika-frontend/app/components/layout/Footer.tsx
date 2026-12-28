import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";

const quickLinks = [
  { label: "Our Story", href: "/our-story" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Notice Board", href: "/notice" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--highlight)]">
      <div className="container mx-auto grid gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-xl font-black text-[var(--foreground)]">
            Global Balbatika
            <span className="mt-1 block text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--primary)]">
              Montessori
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm font-semibold leading-7 text-[var(--foreground)]/75">
            A joyful place where little minds explore, learn, create and grow
            with confidence.
          </p>

          <div className="mt-6 flex gap-3">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="cartoon-btn rounded-full bg-[var(--background)] p-3 text-[var(--foreground)] transition hover:bg-[var(--primary)] hover:text-white"
            >
              <FaFacebookF size={18} />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="cartoon-btn rounded-full bg-[var(--background)] p-3 text-[var(--foreground)] transition hover:bg-[var(--primary)] hover:text-white"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Explore
          </h3>

          <ul className="mt-5 space-y-4">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-[var(--foreground)]/75 transition hover:text-[var(--primary)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Our Approach
          </h3>

          <ul className="mt-5 space-y-4 text-sm font-semibold text-[var(--foreground)]/75">
            <li>Play-Based Learning</li>
            <li>Creative Exploration</li>
            <li>Social Development</li>
            <li>Outdoor Adventures</li>
            <li>Individual Attention</li>
          </ul>
        </div>

        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Get in Touch
          </h3>

          <div className="mt-5 space-y-5 text-sm font-semibold text-[var(--foreground)]/75">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="shrink-0 text-[var(--primary)]" />
              <span>[School address], Pokhara, Nepal</span>
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} className="shrink-0 text-[var(--primary)]" />
              <a href="tel:+977XXXXXXXXXX">[School phone number]</a>
            </p>

            <p className="flex items-center gap-3">
              <Mail size={18} className="shrink-0 text-[var(--primary)]" />
              <a href="mailto:info@example.com">[School email]</a>
            </p>
          </div>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--primary)] hover:text-[var(--accent-dark)]"
          >
            Contact Us <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="border-t-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
        <div className="container mx-auto flex flex-col justify-between gap-3 px-5 py-6 text-xs font-semibold text-[var(--foreground)]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Global Balbatika Montessori. All
            rights reserved.
          </p>

          <p>Made with care for little learners.</p>
        </div>
      </div>
    </footer>
  );
}