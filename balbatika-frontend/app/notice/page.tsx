import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Megaphone, Pin, ArrowRight, Sparkles } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { notices } from "../lib/data";
import { Heading } from "../components/ui/Heading";

export const metadata: Metadata = {
  title: "Notice Board | Global Balbatika Montessori",
  description:
    "View school announcements, admission information and important updates.",
};

// Deterministic per-note tilt + pin colors
const tilts = [
  "rotate-[-2deg]",
  "rotate-[1.5deg]",
  "rotate-[-1deg]",
  "rotate-[2.2deg]",
  "rotate-[-1.8deg]",
  "rotate-[1deg]",
];
const pinColors = [
  "bg-[var(--primary)]",
  "bg-[var(--accent-dark)]",
  "bg-[var(--accent)]",
  "bg-[var(--secondary)]",
];
const paperBg = [
  "bg-[var(--background)]",
  "bg-[var(--highlight)]/35",
  "bg-[var(--surface-green)]",
  "bg-[var(--surface)]",
];

export default function NoticePage() {
  const [featured, ...rest] = notices;

  return (
    <>
      <PageHero
        title="Notice Board"
        description="Stay connected with school announcements and important information."
      />

      {/* ===== Cork board section ===== */}
      <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-16 lg:py-24">
        {/* Soft corner washes */}
        <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-[var(--highlight)] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[var(--secondary)] opacity-25 blur-3xl" />

        <div className="container relative mx-auto px-5">
          {/* Masthead — asymmetric, matches the site */}
          <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
                <Megaphone size={13} />
                School Updates
              </span>
              <p className="mt-5 max-w-sm text-sm font-semibold leading-7 text-[var(--foreground)]/70">
                Important updates and information for parents and guardians.
              </p>
            </div>

            <div className="lg:col-span-7 lg:text-right">
              <Heading
                level={2}
                className="text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem]"
              >
                Latest Notices
                <span className="block text-[var(--primary)]">& Announcements.</span>
              </Heading>
            </div>
          </div>

          {/* ===== Featured notice — big pinned card ===== */}
          {featured && (
            <div className="relative mb-10 mx-auto max-w-4xl">
              {/* Pushpin */}
              <span
                aria-hidden="true"
                className="absolute -top-3 left-1/2 z-20 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border-3 border-[var(--background)] bg-[var(--primary)] shadow-[0_6px_12px_-4px_rgba(0,0,0,0.3)]"
              >
                <Pin size={13} className="rotate-45 text-white" />
              </span>

              <div className="relative rotate-[-0.8deg] overflow-hidden rounded-[2rem_2rem_2rem_4rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] p-7 shadow-[0_20px_40px_-16px_color-mix(in_srgb,var(--primary)_38%,transparent)] sm:p-9">
                {/* Tiny tape corners */}
                <span
                  aria-hidden="true"
                  className="absolute -left-2 top-4 h-4 w-14 rotate-[-8deg] bg-[var(--highlight)]/80 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-2 bottom-4 h-4 w-14 rotate-[6deg] bg-[var(--secondary)]/70 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--highlight)] px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-[var(--foreground)]">
                    <Sparkles size={11} />
                    Featured
                  </span>
                  <span className="rounded-full bg-[var(--surface-green)] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[var(--accent-dark)]">
                    {featured.category}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                    <CalendarDays size={13} />
                    {featured.date}
                  </span>
                </div>

                <Heading level={3} className="mt-4 text-2xl leading-tight sm:text-3xl">
                  {featured.title}
                </Heading>

                <p className="mt-3 max-w-2xl text-sm font-semibold leading-7 text-[var(--text-secondary)]">
                  {featured.description}
                </p>
              </div>
            </div>
          )}

          {/* ===== Pinned notes grid ===== */}
          <div className="mx-auto grid max-w-5xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((notice, index) => {
              const tilt = tilts[index % tilts.length];
              const pin = pinColors[index % pinColors.length];
              const paper = paperBg[index % paperBg.length];

              return (
                <article
                  key={notice.id}
                  className={`group relative ${tilt} transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-10 hover:rotate-0 hover:scale-[1.03]`}
                >
                  {/* Pushpin */}
                  <span
                    aria-hidden="true"
                    className={`absolute -top-2.5 left-1/2 z-20 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-3 border-[var(--background)] shadow-[0_4px_10px_-2px_rgba(0,0,0,0.25)] ${pin}`}
                  >
                    <Pin size={11} className="rotate-45 text-white" />
                  </span>

                  {/* Note paper */}
                  <div
                    className={`relative overflow-hidden rounded-[1.5rem_1.5rem_1.5rem_3rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] p-5 shadow-[0_12px_28px_-12px_color-mix(in_srgb,var(--primary)_30%,transparent)] ${paper}`}
                  >
                    {/* Tape strip top-right */}
                    <span
                      aria-hidden="true"
                      className="absolute -right-2 top-3 h-3.5 w-12 rotate-[8deg] bg-[var(--background)]/80 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
                    />

                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[var(--background)]/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-dark)]">
                        {notice.category}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                        <CalendarDays size={12} />
                        {notice.date}
                      </span>
                    </div>

                    <Heading level={3} className="mt-3 text-lg leading-tight">
                      {notice.title}
                    </Heading>

                    <p className="mt-2 text-sm font-semibold leading-6 text-[var(--text-secondary)]">
                      {notice.description}
                    </p>

                    <Link
                      href="/notice"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.16em] text-[var(--accent-dark)] transition-colors hover:text-[var(--primary)]"
                    >
                      Read notice
                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}