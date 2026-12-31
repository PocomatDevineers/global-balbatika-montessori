import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles, Users, Heart, BookOpen } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { TeachersSection } from "../components/section/TeachersSection"; 
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { teachers } from "../lib/data";

export const metadata: Metadata = {
  title: "Our Teachers | Global Balbatika Montessori",
  description:
    "Meet the educators who encourage curiosity, creativity and confidence.",
};

const stats = [
  { icon: Users, value: `${teachers.length}+`, label: "Caring Educators" },
  { icon: Heart, value: "100%", label: "Child-First Approach" },
  { icon: BookOpen, value: "14+", label: "Years of Experience" },
];

export default function TeachersPage() {
  return (
    <>
      <PageHero
        title="Meet Our Teachers"
        description="Caring educators make a meaningful difference in every child's learning journey."
      />

      {/* ===== Stats strip — page-specific ===== */}
      <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-10">
        <div className="container mx-auto px-5">
          <div className="grid gap-6 sm:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 rounded-2xl border-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] px-5 py-4 shadow-[0_8px_22px_-10px_color-mix(in_srgb,var(--primary)_25%,transparent)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--highlight)]">
                    <Icon size={20} className="text-[var(--foreground)]" />
                  </span>
                  <div>
                    <p className="text-2xl font-black leading-none text-[var(--foreground)]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--foreground)]/60">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Reuse TeachersSection — no duplicate card markup ===== */}
      <TeachersSection />

      {/* ===== Closing CTA band — page-specific ===== */}
      <section className="relative overflow-hidden bg-[var(--surface)] py-16 lg:py-20">
        <div className="pointer-events-none absolute -left-24 top-0 h-64 w-64 rounded-full bg-[var(--highlight)] opacity-50 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[var(--primary)] opacity-20 blur-3xl" />

        <div className="container relative mx-auto px-5">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              <Sparkles size={13} />
              Join Our Community
            </span>

            <Heading level={2} className="text-3xl sm:text-4xl">
              Want To Meet Our Teachers In Person?
            </Heading>

            <Paragraph className="max-w-xl font-semibold">
              Visit our campus, see the classrooms, and talk with the educators
              who will guide your child's first steps into learning.
            </Paragraph>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
              >
                Book a Visit
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_15%,transparent)] bg-[var(--background)] px-6 py-3.5 text-sm font-extrabold text-[var(--foreground)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--highlight)]"
              >
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}