import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)]">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[var(--highlight)] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[var(--secondary)] opacity-30 blur-3xl" />

      <div className="container relative mx-auto grid items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <span className="cartoon-border mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-dark)]">
            <Sparkles size={15} />
            Little Minds, Big Discoveries
          </span>

          <Heading
            level={1}
            className="max-w-2xl text-5xl leading-[1.08] sm:text-6xl lg:text-7xl"
          >
            Where Little
            <span className="block text-[var(--primary)]">Dreams Grow</span>
            Into Big Adventures.
          </Heading>

          <Paragraph className="mt-6 max-w-xl text-lg font-semibold leading-8">
            Every day is an opportunity to explore, imagine, make friends and
            discover something wonderful. Welcome to a place where learning
            feels like an adventure.
          </Paragraph>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="cartoon-btn inline-flex items-center gap-3 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
            >
              Explore Admission
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/our-story"
              className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--highlight)] px-7 py-4 text-sm font-extrabold text-[var(--foreground)]"
            >
              <PlayCircle size={19} />
              Discover Our Story
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-4">
            <div className="flex -space-x-3">
              <span className="cartoon-border flex h-12 w-12 items-center justify-center rounded-full bg-[var(--secondary)] text-lg">
                🌱
              </span>
              <span className="cartoon-border flex h-12 w-12 items-center justify-center rounded-full bg-[var(--highlight)] text-lg">
                🎨
              </span>
              <span className="cartoon-border flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-lg">
                ⭐
              </span>
            </div>

            <p className="text-sm font-semibold text-[var(--text-secondary)]">
              <strong className="block text-[var(--foreground)]">
                Learn. Play. Discover.
              </strong>
              A wonderful journey begins here.
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="cartoon-border relative aspect-[4/4.2] overflow-hidden rounded-[2.5rem] bg-[var(--surface-green)]">
            <Image
              src="/images/hero.jpg"
              alt="Children enjoying a Montessori learning environment"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="cartoon-border animate-floaty absolute -left-5 top-12 rounded-2xl bg-[var(--background)] p-4 sm:-left-10">
            <span className="text-2xl">🎨</span>
            <p className="mt-1 text-xs font-extrabold text-[var(--foreground)]">
              Creative Learning
            </p>
          </div>

          <div
            className="cartoon-border animate-floaty absolute -bottom-5 right-4 rounded-2xl bg-[var(--highlight)] p-4 sm:right-8"
            style={{ animationDelay: "1s" }}
          >
            <span className="text-2xl">🌈</span>
            <p className="mt-1 text-xs font-extrabold text-[var(--foreground)]">
              Endless Adventures
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}