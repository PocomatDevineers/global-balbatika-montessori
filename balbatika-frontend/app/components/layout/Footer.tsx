
import Link from "next/link";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  MapPinned,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";

const quickLinks = [
  { label: "Our Story", href: "/our-story" },
  { label: "Our Teachers", href: "/teachers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Notice Board", href: "/notice" },
  { label: "Contact Us", href: "/contact" },
];

const schoolAddress =
  "Ranipauwa Rd, Pokhara, Gandaki Province 33700, Nepal";

const schoolPhone = "9816615085";
const schoolPhoneLink = "+9779816615085";

const facebookUrl =
  "https://www.facebook.com/globalbalbatika/";

const instagramUrl =
  "https://www.instagram.com/explore/locations/387456475028138/global-bal-batika-menteswori-school-pokhara/";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Global+Bal+Batika+Montessori+Pokhara";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3515.6547834828266!2d83.99747889999999!3d28.217799199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39959435a64db4bf%3A0x3b38d6ccf36036a6!2sGlobal%20Bal%20Batika%20Montessori!5e0!3m2!1sen!2snp!4v1798534722543!5m2!1sen!2snp";

export function Footer() {
  return (
    <footer className="border-t-4 border-[var(--primary)]/20 bg-[var(--highlight)]">

      {/* Main Footer */}
      <div className="container mx-auto grid gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

        {/* School Information */}
        <div>
          <Link
            href="/"
            className="inline-block text-xl font-black text-[var(--foreground)]"
          >
            Global Balbatika
            <span className="mt-1 block text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--primary)]">
              Montessori
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm font-semibold leading-7 text-[var(--foreground)]/75">
            A joyful place where little minds explore, learn,
            create and grow with confidence.
          </p>

          {/* Social Media */}
          <div className="mt-6 flex gap-3">
            <a
              href={facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Facebook page"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--foreground)] shadow-sm transition hover:-translate-y-1 hover:bg-[var(--primary)] hover:text-white"
            >
              <FaFacebookF size={17} />
            </a>

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--foreground)] shadow-sm transition hover:-translate-y-1 hover:bg-[var(--primary)] hover:text-white"
            >
              <FaInstagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Explore
          </h3>

          <ul className="mt-5 space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-semibold text-[var(--foreground)]/70 transition hover:pl-1 hover:text-[var(--primary)]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Approach */}
        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Our Approach
          </h3>

          <ul className="mt-5 space-y-3 text-sm font-semibold text-[var(--foreground)]/70">
            <li>Play-Based Learning</li>
            <li>Creative Exploration</li>
            <li>Social Development</li>
            <li>Outdoor Adventures</li>
            <li>Individual Attention</li>
          </ul>
        </div>

        {/* Contact and Map */}
        <div>
          <h3 className="text-base font-black text-[var(--foreground)]">
            Find Our School
          </h3>

          <div className="mt-5 space-y-4 text-sm font-semibold text-[var(--foreground)]/75">

            {/* Address */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition hover:text-[var(--primary)]"
            >
              <MapPin
                size={18}
                className="mt-0.5 shrink-0 text-[var(--primary)]"
              />
              <span>{schoolAddress}</span>
            </a>

            {/* Phone */}
            <a
              href={`tel:${schoolPhoneLink}`}
              className="flex items-center gap-3 transition hover:text-[var(--primary)]"
            >
              <Phone
                size={18}
                className="shrink-0 text-[var(--primary)]"
              />
              <span>{schoolPhone}</span>
            </a>
          </div>

          {/* Google Map */}
          <div className="mt-5 overflow-hidden rounded-2xl border-2 border-white shadow-sm">
            <iframe
              src={mapEmbedUrl}
              title="Global Balbatika Montessori location"
              width="100%"
              height="150"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ border: 0 }}
              className="block w-full"
            />
          </div>

          {/* Directions */}
          <a
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-[var(--primary)] transition hover:gap-3"
          >
            <MapPinned size={16} />
            Get Directions
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[var(--foreground)]/10">
        <div className="container mx-auto flex flex-col justify-between gap-3 px-5 py-6 text-xs font-semibold text-[var(--foreground)]/65 sm:flex-row">

          <p>
            © 2026 Global Balbatika Montessori. All rights reserved.
          </p>

          <p>
            Made with care for little learners. ❤️
          </p>

        </div>
      </div>
    </footer>
  );
}
