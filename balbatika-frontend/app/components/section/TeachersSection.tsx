import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { teachers } from "@/app/lib/data";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

const accents = [
  { bg: "bg-[var(--secondary)]", text: "text-[var(--foreground)]", glow: "bg-[var(--secondary)]/25" },
  { bg: "bg-[var(--highlight)]", text: "text-[var(--foreground)]", glow: "bg-[var(--highlight)]/35" },
  { bg: "bg-[var(--accent)]", text: "text-[var(--foreground)]", glow: "bg-[var(--accent)]/30" },
  { bg: "bg-[var(--primary)]", text: "text-white", glow: "bg-[var(--primary)]/25" },
];

export function TeachersSection() {
  return (
    <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
      {/* Soft corner wash */}
      <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-[var(--highlight)] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[var(--secondary)] opacity-25 blur-3xl" />

      <div className="container relative mx-auto px-5">
        {/* ===== Asymmetric masthead ===== */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              <Sparkles size={13} />
              Meet Our Educators
            </span>

            <Paragraph className="mt-5 max-w-sm text-sm font-semibold leading-7">
              Behind every wonderful learning experience is a caring educator
              who encourages children to discover their potential.
            </Paragraph>
          </div>

          <div className="lg:col-span-7 lg:text-right">
            <Heading
              level={2}
              className="text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem]"
            >
              Guiding Little Minds
              <span className="block text-[var(--primary)]">
                With Big Hearts.
              </span>
            </Heading>

            {/* Doodle underline */}
            <svg
              aria-hidden="true"
              className="ml-auto mt-3 hidden h-3 w-56 lg:block"
              viewBox="0 0 220 12"
              fill="none"
            >
              <path
                d="M2 8 C 40 2, 80 10, 120 5 C 160 0, 190 9, 218 4"
                stroke="var(--accent-dark)"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* ===== Teacher cards ===== */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {teachers.map((teacher, index) => {
            const accent = accents[index % accents.length];
            const stagger =
              index % 3 === 1
                ? "lg:translate-y-6"
                : index % 3 === 2
                  ? "lg:translate-y-2"
                  : "";

            return (
              <article
                key={teacher.id}
                className={`group relative ${stagger}`}
              >
                {/* Rotating glow blob behind card */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${accent.glow}`}
                />

                {/* Card body — asymmetric rounded corner for character */}
                <div className="relative overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_4.5rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] shadow-[0_14px_34px_-14px_color-mix(in_srgb,var(--primary)_30%,transparent)] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:-translate-y-1.5 group-hover:rotate-[-0.6deg]">
                  {/* Portrait */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[var(--surface-green)]">
                    <Image
                      src={teacher.image}
                      alt={teacher.name}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                    />

                    {/* Bottom gradient so the name plate reads */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[var(--foreground)]/80 to-transparent" />

                    {/* Role pill — top-left, sits over photo */}
                    <span
                      className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] shadow-[0_4px_10px_-4px_color-mix(in_srgb,var(--foreground)_40%,transparent)] ${accent.bg} ${accent.text}`}
                    >
                      {teacher.role}
                    </span>

                    {/* Star badge — top-right, spins on hover */}
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--background)]/80 bg-[var(--background)]/90 transition-transform duration-500 group-hover:rotate-45">
                      <Star
                        size={15}
                        className="fill-[var(--accent-dark)] text-[var(--accent-dark)]"
                      />
                    </span>

                    {/* Name plate — bottom-left over gradient */}
                    <div className="absolute inset-x-4 bottom-4">
                      <Heading
                        level={3}
                        className="text-2xl leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
                      >
                        {teacher.name}
                      </Heading>
                    </div>
                  </div>

                  {/* Description panel */}
                  <div className="relative p-6">
                    {/* Color accent bar at top of panel */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-6 top-0 h-1 rounded-full ${accent.bg}`}
                    />

                    <p className="mt-2 text-sm font-semibold leading-7 text-[var(--text-secondary)]">
                      {teacher.description}
                    </p>

                    {/* Subtle arrow hint */}
                    <div className="mt-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--accent-dark)]">
                      <span>Learn more</span>
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* ===== CTA — pill + doodle underline ===== */}
        <div className="mt-14 flex flex-col items-center gap-3">
          <Link
            href="/teachers"
            className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
          >
            Meet All Our Teachers
            <ArrowRight size={18} />
          </Link>

          <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[var(--foreground)]/50">
            Caring · Curious · Creative
          </span>
        </div>
      </div>
    </section>
  );
}