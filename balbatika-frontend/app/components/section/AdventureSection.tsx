import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Lightbulb, Music, Star, Sparkles } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

const activities = [
  {
    icon: Leaf,
    title: "Nature Explorers",
    description: "Discover nature, plants and the world around us.",
  },
  {
    icon: Lightbulb,
    title: "Curious Thinkers",
    description: "Ask questions, solve problems and discover new ideas.",
  },
  {
    icon: Music,
    title: "Creative Expression",
    description: "Enjoy music, art, movement and imaginative play.",
  },
  {
    icon: Star,
    title: "Little Achievements",
    description: "Celebrate progress, confidence and independence.",
  },
];

const adventureShots = [
  {
    src: "/images/gallery/gallery-3.jpg",
    alt: "Children exploring and enjoying outdoor activities",
    label: "Explore",
    shape:
      "rounded-[62%_38%_55%_45%/48%_55%_45%_52%]",
    slot:
      "top-[2%] left-[6%] w-[54%] h-[54%] rotate-[-4deg] animate-[adventureFloatA_6s_ease-in-out_infinite]",
    badge: "bottom-[-8px] left-[12%]",
  },
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "Children discovering nature on a trail",
    label: "Discover",
    shape:
      "rounded-[22%] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]",
    slot:
      "top-[0%] right-[4%] w-[38%] h-[38%] rotate-[9deg] animate-[adventureFloatB_5s_ease-in-out_infinite]",
    badge: "bottom-[-10px] right-[10%]",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Kids laughing during a creative activity",
    label: "Create",
    shape:
      "rounded-[50%_50%_16px_16px/40%_40%_16px_16px]",
    slot:
      "bottom-[4%] left-[0%] w-[40%] h-[48%] rotate-[3deg] animate-[adventureFloatC_7s_ease-in-out_infinite]",
    badge: "top-[-8px] left-[8%]",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    alt: "Children celebrating a little achievement",
    label: "Achieve",
    shape:
      "rounded-[18px] [clip-path:polygon(0%_0%,100%_0%,100%_38%,92%_50%,100%_62%,100%_100%,0%_100%,0%_62%,8%_50%,0%_38%)]",
    slot:
      "bottom-[6%] right-[2%] w-[50%] h-[42%] rotate-[-6deg] animate-[adventureFloatD_5.5s_ease-in-out_infinite]",
    badge: "top-[-8px] right-[12%]",
  },
];

export function AdventureSection() {
  return (
    <section className="overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--accent)] py-20 lg:py-28">
      <div className="container mx-auto grid items-center gap-14 px-5 lg:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-[var(--background)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
            Every Day Is An Adventure
          </span>

          <Heading level={2} className="mt-4 text-4xl leading-tight sm:text-5xl">
            Little Adventures.
            <span className="block text-[var(--background)]">
              Wonderful Discoveries.
            </span>
          </Heading>

          <Paragraph className="mt-6 font-semibold text-[var(--foreground)]/80">
            Learning happens everywhere. Through exploration, creative
            activities and meaningful experiences, children get opportunities
            to understand the world around them.
          </Paragraph>

          <div className="mt-10 grid gap-7 sm:grid-cols-2">
            {activities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.title} className="flex gap-4">
                  <div className="cartoon-border flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--background)]">
                    <Icon size={22} className="text-[var(--accent-dark)]" />
                  </div>
                  <div>
                    <h3 className="font-black text-[var(--foreground)]">
                      {activity.title}
                    </h3>
                    <p className="mt-2 text-sm font-semibold leading-6 text-[var(--foreground)]/75">
                      {activity.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            href="/gallery"
            className="cartoon-btn mt-10 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
          >
            Explore Our Moments
            <ArrowRight size={17} />
          </Link>
        </div>

        {/* ---------- Adventure collage: 4 differently-shaped images ---------- */}
        <div className="relative mx-auto aspect-square w-full max-w-xl min-h-[420px] [@media(max-width:640px)]:min-h-[340px]">
          {/* Decorative dashed trail behind the shapes */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 400 400"
            fill="none"
          >
            <path
              d="M40 330 C 90 250, 160 300, 200 220 C 240 140, 300 180, 350 80"
              stroke="var(--accent-dark)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="2 14"
              opacity="0.55"
            />
          </svg>

          {adventureShots.map((shot) => (
            <div
              key={shot.src}
              className={`group absolute z-[1] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-[5] hover:scale-[1.06] hover:rotate-[-1.5deg] hover:[animation:none] ${shot.slot}`}
            >
              <div
                className={`relative h-full w-full overflow-hidden border-3 border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] bg-[var(--background)] shadow-[0_10px_26px_-8px_color-mix(in_srgb,var(--primary)_32%,transparent)] ${shot.shape}`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 1024px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>

              <span
                className={`absolute z-[2] inline-flex items-center gap-1 whitespace-nowrap rounded-full border-2 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.08em] text-[var(--accent-dark)] shadow-[0_4px_10px_-4px_color-mix(in_srgb,var(--primary)_35%,transparent)] ${shot.badge}`}
              >
                <Sparkles size={13} />
                {shot.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes (Tailwind arbitrary animation names need these defined) */}
      <style>{`
        @keyframes adventureFloatA {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50%      { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes adventureFloatB {
          0%, 100% { transform: translateY(0) rotate(9deg); }
          50%      { transform: translateY(-8px) rotate(10deg); }
        }
        @keyframes adventureFloatC {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50%      { transform: translateY(-12px) rotate(4deg); }
        }
        @keyframes adventureFloatD {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50%      { transform: translateY(-9px) rotate(-7deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          [class*="adventureFloat"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}