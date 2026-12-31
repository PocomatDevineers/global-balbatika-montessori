import Link from "next/link";
import { ArrowRight, Home, Compass, Sparkles, TreePine } from "lucide-react";
import { Heading } from "./components/ui/Heading";
import { Paragraph } from "./components/ui/Paragraph";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-16 lg:py-24">
      {/* Soft corner washes */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[var(--highlight)] opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[var(--secondary)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-64 w-64 rounded-full bg-[var(--accent)] opacity-25 blur-3xl" />

      {/* Faint graph-paper dots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:radial-gradient(color-mix(in_srgb,var(--foreground)_18%,transparent)_1px,transparent_1px)] [background-size:22px_22px]"
      />

      {/* Wandering dashed trail behind everything */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 620 C 180 480, 320 700, 520 540 C 700 400, 880 600, 1080 420 C 1140 370, 1200 380, 1260 340"
          stroke="var(--accent-dark)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="3 18"
          opacity="0.45"
        />
      </svg>

      <div className="container relative mx-auto px-5">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* ===== LEFT: big 404 typography ===== */}
          <div className="relative order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              <Compass size={13} />
              Lost In The Woods
            </span>

            {/* Stacked 404 — each digit a different shape/color */}
            <div className="mt-6 flex items-end gap-2 sm:gap-3">
              <span className="relative flex h-28 w-24 items-center justify-center rounded-[3rem_1.5rem_3rem_1.5rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] text-6xl font-black text-[var(--primary)] shadow-[0_14px_30px_-12px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:h-36 sm:w-32 sm:text-8xl">
                4
              </span>

              <span className="relative flex h-32 w-28 items-center justify-center rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--highlight)] text-6xl font-black text-[var(--foreground)] shadow-[0_14px_30px_-12px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:h-44 sm:w-40 sm:text-8xl">
                0
                {/* Little face inside the 0 */}
                <span className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
                  <span className="flex gap-2">
                    <span className="h-2 w-2 rounded-full bg-[var(--foreground)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--foreground)]" />
                  </span>
                  <span className="h-1.5 w-4 rounded-full bg-[var(--foreground)]/70" />
                </span>
              </span>

              <span className="relative flex h-28 w-24 items-center justify-center rounded-[1.5rem_3rem_1.5rem_3rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] text-6xl font-black text-[var(--accent-dark)] shadow-[0_14px_30px_-12px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:h-36 sm:w-32 sm:text-8xl">
                4
              </span>
            </div>

            <Heading level={1} className="mt-8 text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
              This Page Wandered
              <span className="block text-[var(--primary)]">Off The Trail.</span>
            </Heading>

            <Paragraph className="mt-5 max-w-md font-semibold">
              The page you're looking for doesn't exist — maybe it found a
              new adventure. Let's guide you back to a familiar path.
            </Paragraph>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
              >
                <Home size={17} />
                Back To Home
              </Link>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] bg-[var(--background)] px-6 py-3.5 text-sm font-extrabold text-[var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--highlight)]"
              >
                Explore Gallery
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Friendly note */}
            <p className="mt-8 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--foreground)]/50">
              <Sparkles size={13} className="text-[var(--accent-dark)]" />
              Even lost pages lead to discoveries
            </p>
          </div>

          {/* ===== RIGHT: blob illustration panel ===== */}
          <div className="relative order-1 mx-auto w-full max-w-md lg:order-2">
            {/* Big organic blob backdrop */}
            <div className="relative aspect-square w-full overflow-hidden rounded-[62%_38%_55%_45%/48%_55%_45%_52%] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--surface-green)] shadow-[0_24px_50px_-20px_color-mix(in_srgb,var(--primary)_38%,transparent)]">
              {/* Concentric rings — like a target / compass */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[86%] w-[86%] rounded-full border-3 border-dashed border-[var(--accent-dark)]/30" />
                <div className="absolute h-[62%] w-[62%] rounded-full border-3 border-dashed border-[var(--accent-dark)]/45" />
                <div className="absolute h-[38%] w-[38%] rounded-full border-3 border-dashed border-[var(--accent-dark)]/60" />
              </div>

              {/* Center compass + tree icon cluster */}
              <div className="relative flex h-full flex-col items-center justify-center gap-3 px-8 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] shadow-[0_10px_22px_-8px_color-mix(in_srgb,var(--primary)_35%,transparent)]">
                  <Compass size={36} className="text-[var(--accent-dark)]" />
                </span>

                <p className="text-[11px] font-black uppercase tracking-[0.22em] text-[var(--foreground)]/65">
                  You Are Here
                </p>
                <p className="text-sm font-extrabold text-[var(--foreground)]">
                  Somewhere between
                  <br />
                  curiosity & imagination
                </p>
              </div>

              {/* Tiny tree sprig, bottom-right inside blob */}
              <TreePine
                aria-hidden="true"
                size={44}
                className="pointer-events-none absolute bottom-5 right-8 rotate-[8deg] text-[var(--accent-dark)]/50"
              />
            </div>

            {/* Rotated "map stamp" hanging off the blob */}
            <div className="absolute -bottom-4 -left-4 rotate-[-8deg] rounded-full border-2 border-dashed border-[var(--accent-dark)] bg-[var(--background)] px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              Map · 404
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}