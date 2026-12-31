import Image from "next/image";
import Link from "next/link";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)]">
      {/* Soft color wash blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[var(--highlight)] opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-[var(--secondary)] opacity-30 blur-3xl" />

      <div className="container relative mx-auto px-5 py-16 md:py-24">
        {/* Stage wrapper */}
        <div className="relative">
          {/* Big hero photo — bleeds toward the right, rounded on left side only */}
          <div className="relative ml-auto aspect-[5/4] w-full max-w-3xl overflow-hidden rounded-[2.5rem_2.5rem_2.5rem_7rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--surface-green)] shadow-[0_18px_40px_-14px_color-mix(in_srgb,var(--primary)_30%,transparent)] lg:aspect-[16/11] lg:w-[70%]">
            <Image
              src="/images/hero.jpg"
              alt="Children enjoying a Montessori learning environment"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 65vw"
              className="object-cover"
            />
          </div>

          {/* Circular portrait bubble — overlaps bottom-left of big photo */}
          <div className="absolute -bottom-8 left-0 hidden h-36 w-36 overflow-hidden rounded-full border-4 border-[var(--background)] shadow-[0_10px_24px_-8px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:block lg:left-4 lg:h-44 lg:w-44">
            <Image
              src="/images/gallery/gallery-2.jpg"
              alt="Child enjoying creative play"
              fill
              sizes="180px"
              className="object-cover"
            />
          </div>

          {/* Text block — anchored bottom-left, sits on a soft white panel */}
          <div className="relative z-10 mt-10 max-w-xl rounded-[2rem] border-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] p-7 shadow-[0_14px_32px_-12px_color-mix(in_srgb,var(--primary)_28%,transparent)] sm:ml-10 lg:absolute lg:bottom-8 lg:left-0 lg:mt-0 lg:ml-0 lg:bg-[var(--background)]/95 lg:backdrop-blur-sm">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--highlight)] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[var(--foreground)]">
              <Sparkles size={13} />
              Little Minds, Big Discoveries
            </span>

            <Heading
              level={1}
              className="text-4xl leading-[1.05] sm:text-5xl"
            >
              Where Little{" "}
              <span className="text-[var(--primary)]">Dreams</span> Grow
              Into Big Adventures.
            </Heading>

            <Paragraph className="mt-4 text-sm font-semibold leading-7">
              Every day is an opportunity to explore, imagine, make friends
              and discover something wonderful.
            </Paragraph>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-extrabold text-white"
              >
                Explore Admission
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/our-story"
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-extrabold text-[var(--foreground)] transition-colors hover:text-[var(--accent-dark)]"
              >
                <PlayCircle size={19} className="text-[var(--accent-dark)]" />
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}