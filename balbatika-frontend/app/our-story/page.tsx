import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, Lightbulb, Target, Users, Sparkles, ArrowRight } from "lucide-react";
import { PageHero } from "../components/shared/PageHero";
import { Heading } from "../components/ui/Heading";
import { Paragraph } from "../components/ui/Paragraph";
import { SectionHeading } from "../components/shared/SectionHeading";

export const metadata: Metadata = {
  title: "Our Story | Global Balbatika Montessori",
  description:
    "Learn about the vision, values and learning philosophy of Global Balbatika Montessori.",
};

const values = [
  {
    icon: Heart,
    title: "Care and Kindness",
    description:
      "We believe children grow best when they feel loved, respected and supported.",
    tape: "bg-[var(--primary)]/60 rotate-[-6deg]",
    card:
      "rotate-[-2.5deg] rounded-[2rem_2rem_2rem_4.5rem] bg-[var(--background)]",
    iconBg: "bg-[var(--secondary)]",
    iconColor: "text-[var(--foreground)]",
    offset: "lg:mt-0",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "We encourage children to ask questions, explore and discover new possibilities.",
    tape: "bg-[var(--highlight)]/80 rotate-[5deg]",
    card: "rotate-[2deg] rounded-[4.5rem_2rem_2rem_2rem] bg-[var(--highlight)]/40",
    iconBg: "bg-[var(--highlight)]",
    iconColor: "text-[var(--foreground)]",
    offset: "lg:mt-10",
  },
  {
    icon: Target,
    title: "Independence",
    description:
      "We support children in building confidence and taking ownership of their learning.",
    tape: "bg-[var(--accent)]/70 rotate-[-4deg]",
    card: "rotate-[-1.5deg] rounded-[2rem_4.5rem_2rem_2rem] bg-[var(--background)]",
    iconBg: "bg-[var(--accent)]",
    iconColor: "text-[var(--foreground)]",
    offset: "lg:mt-4",
  },
  {
    icon: Users,
    title: "Togetherness",
    description: "We value friendship, cooperation and respect for others.",
    tape: "bg-[var(--secondary)]/70 rotate-[6deg]",
    card: "rotate-[2.5deg] rounded-[2rem_2rem_4.5rem_2rem] bg-[var(--surface-green)]",
    iconBg: "bg-[var(--primary)]",
    iconColor: "text-white",
    offset: "lg:mt-14",
  },
];

const storyShots = [
  {
    src: "/images/school.jpg",
    alt: "Global Balbatika Montessori learning environment",
    shape: "rounded-[50%_50%_16px_16px/42%_42%_16px_16px]",
    slot: "top-[2%] right-[4%] w-[62%] h-[80%] rotate-[-3deg] animate-[storyFloatA_6s_ease-in-out_infinite]",
    tape: "bg-[var(--primary)]/60 rotate-[-6deg]",
  },
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "Children discovering nature on a trail",
    shape: "rounded-[62%_38%_55%_45%/48%_55%_45%_52%]",
    slot: "top-[0%] left-[2%] w-[40%] h-[40%] rotate-[8deg] animate-[storyFloatB_5s_ease-in-out_infinite]",
    tape: "bg-[var(--highlight)]/80 rotate-[5deg]",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Kids laughing during a creative activity",
    shape:
      "rounded-[18px] [clip-path:polygon(0%_0%,100%_0%,100%_38%,92%_50%,100%_62%,100%_100%,0%_100%,0%_62%,8%_50%,0%_38%)]",
    slot: "bottom-[2%] left-[0%] w-[44%] h-[46%] rotate-[-6deg] animate-[storyFloatC_7s_ease-in-out_infinite]",
    tape: "bg-[var(--accent)]/70 rotate-[-4deg]",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero
        title="Our Story"
        description="Every child has a unique story to tell. We create a place where those stories begin with curiosity, confidence and discovery."
      />

      {/* ============================================================
          SECTION 1 — WHO WE ARE (adventure collage, 3 shapes)
      ============================================================ */}
      <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
        {/* faint graph-paper dot grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:radial-gradient(color-mix(in_srgb,var(--foreground)_18%,transparent)_1px,transparent_1px)] [background-size:22px_22px]"
        />

        <div className="container relative mx-auto px-5">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
            {/* ---------- LEFT: 3-shape adventure collage ---------- */}
            <div className="relative order-2 lg:order-1 lg:col-span-7">
              <div className="relative mx-auto aspect-square w-full max-w-2xl min-h-[420px] [@media(max-width:640px)]:min-h-[340px]">
                {/* hand-drawn dashed trail */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-0 h-full w-full"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <path
                    d="M20 360 C 80 260, 150 320, 220 230 C 270 170, 320 180, 380 70"
                    stroke="var(--accent-dark)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="2 14"
                    opacity="0.6"
                  />
                  <g transform="translate(372 62)" opacity="0.8">
                    <path
                      d="M0 -14 L3 -3 L14 0 L3 3 L0 14 L-3 3 L-14 0 L-3 -3 Z"
                      fill="var(--accent-dark)"
                    />
                  </g>
                </svg>

                {storyShots.map((shot) => (
                  <div
                    key={shot.src}
                    className={`group absolute z-[1] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-[5] hover:scale-[1.05] hover:rotate-[-1.5deg] hover:[animation:none] ${shot.slot}`}
                  >
                    {/* washi tape strip */}
                    <span
                      className={`absolute -top-2 left-1/2 z-[3] h-4 w-16 -translate-x-1/2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] ${shot.tape}`}
                    />
                    <div
                      className={`relative h-full w-full overflow-hidden border-3 border-[color-mix(in_srgb,var(--foreground)_16%,transparent)] bg-[var(--background)] shadow-[0_14px_30px_-10px_color-mix(in_srgb,var(--primary)_35%,transparent)] ${shot.shape}`}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 1024px) 60vw, 45vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                ))}

                {/* rotated stamp */}
                <div className="absolute bottom-[-6px] right-[6%] z-[6] rotate-[8deg] rounded-full border-2 border-dashed border-[var(--accent-dark)] bg-[var(--background)] px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[var(--accent-dark)]">
                  Est. 2010 ✦ Mont
                </div>
              </div>
            </div>

            {/* ---------- RIGHT: text that slightly overlaps collage ---------- */}
            <div className="relative order-1 lg:order-2 lg:col-span-5 lg:pt-6 lg:-ml-6">
              <span className="animate-wiggle mb-6 inline-flex items-center gap-2 rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--highlight)] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[var(--foreground)] shadow-[0_6px_14px_-6px_color-mix(in_srgb,var(--primary)_35%,transparent)]">
                <Sparkles size={15} />
                Who We Are
              </span>

              <Heading
                level={2}
                className="text-4xl leading-[1.05] sm:text-5xl"
              >
                Growing Through
                <span className="relative ml-2 inline-block rotate-[-3deg] rounded-xl bg-[var(--accent-dark)] px-3 pb-1 text-[0.78em] font-black text-white shadow-[0_6px_14px_-6px_color-mix(in_srgb,var(--primary)_45%,transparent)]">
                  Discovery.
                </span>
              </Heading>

              <Paragraph className="mt-6 font-semibold">
                We believe early childhood is a precious time for exploration,
                imagination and personal growth.
              </Paragraph>

              <Paragraph className="mt-4 font-semibold">
                At Global Balbatika Montessori, our aim is to provide an
                environment where children feel encouraged to learn, ask
                questions, develop relationships and discover their abilities.
              </Paragraph>

              <Paragraph className="mt-4 font-semibold">
                We see education as more than memorizing information. It is
                about helping children develop the confidence and skills they
                need for the journey ahead.
              </Paragraph>

              {/* small dashed trail + compass arrow pointing toward values */}
              <div className="mt-8 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[var(--accent-dark)]">
                <svg
                  aria-hidden="true"
                  width="46"
                  height="12"
                  viewBox="0 0 46 12"
                  fill="none"
                >
                  <path
                    d="M0 6 H38"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="2 6"
                  />
                  <path
                    d="M36 1 L44 6 L36 11"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                What guides us
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2 — VALUES (staggered tilted sticker cards)
      ============================================================ */}
      <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-20 lg:py-28">
        {/* soft blob washes */}
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[var(--highlight)] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-[var(--secondary)] opacity-30 blur-3xl" />

        <div className="container relative mx-auto px-5">
          <SectionHeading
            eyebrow="Our Values"
            title="The Things That Guide Us."
            description="The principles that shape the way we care, teach and encourage every child."
          />

          {/* Staggered, tilted, different-corner-rounded cards */}
          <div className="relative mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {/* dashed trail running behind the cards */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -z-0 hidden h-24 w-full lg:block"
              viewBox="0 0 1200 100"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M20 70 C 180 20, 320 90, 480 55 C 640 20, 800 85, 980 45 C 1080 25, 1150 60, 1180 50"
                stroke="var(--accent-dark)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="2 12"
                opacity="0.5"
              />
            </svg>

            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className={`group relative z-[1] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-[5] hover:rotate-0 hover:scale-[1.03] ${value.card} ${value.offset}`}
                >
                  {/* washi tape on top edge */}
                  <span
                    className={`absolute -top-2 left-1/2 z-[3] h-4 w-16 -translate-x-1/2 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] ${value.tape}`}
                  />

                  <div className="border-3 border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] p-6 shadow-[0_14px_30px_-10px_color-mix(in_srgb,var(--primary)_35%,transparent)]">
                    <div
                      className={`cartoon-border flex h-14 w-14 items-center justify-center rounded-2xl ${value.iconBg}`}
                    >
                      <Icon size={26} className={value.iconColor} />
                    </div>

                    <Heading level={3} className="mt-5 text-xl">
                      {value.title}
                    </Heading>

                    <Paragraph className="mt-3 text-sm font-semibold">
                      {value.description}
                    </Paragraph>

                    {/* little star tucked in the corner */}
                    <Sparkles
                      aria-hidden="true"
                      size={16}
                      className="absolute bottom-3 right-3 text-[var(--accent-dark)]/50 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-125"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — CLOSING (torn-paper ribbon + stamp + CTA)
      ============================================================ */}
      <section className="relative overflow-hidden bg-[var(--background)] py-20 lg:py-24">
        <div className="container relative mx-auto px-5">
          <div className="relative mx-auto max-w-3xl">
            {/* Torn-paper ribbon backdrop */}
            <span
              aria-hidden="true"
              className="absolute inset-x-[-16px] inset-y-[-10px] -z-10 rotate-[-1.2deg] bg-[var(--highlight)]/60 [clip-path:polygon(2%_0%,100%_4%,98%_100%,0%_94%)]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-[-10px] inset-y-[-4px] -z-10 rotate-[0.8deg] bg-[var(--background)] [clip-path:polygon(0%_3%,99%_0%,100%_96%,1%_100%)]"
            />

            <div className="px-6 py-10 text-center sm:px-12">
              {/* rotated stamp */}
              <span className="mb-6 inline-block rotate-[-4deg] rounded-full border-2 border-dashed border-[var(--accent-dark)] bg-[var(--background)] px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-dark)]">
                ✦ Every Step Counts ✦
              </span>

              <Heading level={2} className="text-3xl sm:text-4xl lg:text-5xl">
                Every Little{" "}
                <span className="relative inline-block rotate-[2deg] rounded-xl bg-[var(--primary)] px-3 pb-1 text-white">
                  Step
                </span>{" "}
                Matters.
              </Heading>

              <Paragraph className="mx-auto mt-5 max-w-2xl font-semibold">
                Our goal is to make every learning experience meaningful,
                enjoyable and full of opportunities to grow.
              </Paragraph>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-extrabold text-white"
                >
                  Start the Journey
                  <ArrowRight size={17} />
                </Link>
                <Link
                  href="/programs"
                  className="group inline-flex items-center gap-2 rounded-2xl border-3 border-dashed border-[var(--foreground)]/25 bg-[var(--background)]/60 px-6 py-3 text-sm font-extrabold text-[var(--foreground)] transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-[-1deg] hover:bg-[var(--highlight)]"
                >
                  Explore Programs
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* faint corner doodles */}
        <Heart
          aria-hidden="true"
          size={54}
          className="pointer-events-none absolute left-[6%] top-10 rotate-[-14deg] fill-[var(--primary)]/20 text-[var(--primary)]/30"
        />
        <Sparkles
          aria-hidden="true"
          size={44}
          className="pointer-events-none absolute bottom-10 right-[8%] rotate-[10deg] text-[var(--accent-dark)]/40"
        />
      </section>

      {/* Per-tile float keyframes + reduced-motion */}
      <style>{`
        @keyframes storyFloatA {
          0%, 100% { transform: translateY(0) rotate(-3deg); }
          50%      { transform: translateY(-10px) rotate(-2deg); }
        }
        @keyframes storyFloatB {
          0%, 100% { transform: translateY(0) rotate(8deg); }
          50%      { transform: translateY(-8px) rotate(9deg); }
        }
        @keyframes storyFloatC {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50%      { transform: translateY(-12px) rotate(-5deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          [class*="storyFloat"] { animation: none !important; }
        }
      `}</style>
    </>
  );
}