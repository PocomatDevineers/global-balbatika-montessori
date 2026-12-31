import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

const highlights = [
  "Child-centered learning experiences",
  "A caring and encouraging environment",
  "Creative and hands-on activities",
  "Learning at every child's own pace",
];

const aboutShots = [
  {
    src: "/images/school.jpg",
    alt: "Global Balbatika Montessori learning environment",
    label: "Our Space",
    shape: "rounded-[62%_38%_55%_45%/48%_55%_45%_52%]",
    slot:
      "top-[4%] left-[4%] w-[58%] h-[58%] rotate-[-4deg] animate-[aboutFloatA_6s_ease-in-out_infinite]",
    badge: "bottom-[-10px] left-[14%]",
  },
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "Children discovering nature on a trail",
    label: "Discover",
    shape:
      "rounded-[22%] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]",
    slot:
      "top-[0%] right-[2%] w-[38%] h-[38%] rotate-[10deg] animate-[aboutFloatB_5s_ease-in-out_infinite]",
    badge: "bottom-[-12px] right-[10%]",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Kids laughing during a creative activity",
    label: "Create",
    shape: "rounded-[50%_50%_16px_16px/40%_40%_16px_16px]",
    slot:
      "bottom-[2%] right-[8%] w-[46%] h-[46%] rotate-[3deg] animate-[aboutFloatC_7s_ease-in-out_infinite]",
    badge: "top-[-10px] right-[12%]",
  },
];

export function AboutPreview() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
      <div className="container mx-auto grid items-center gap-14 px-5 lg:grid-cols-2">
        {/* ---------- Adventure collage: 3 differently-shaped images ---------- */}
        <div className="relative mx-auto aspect-square w-full max-w-xl min-h-[420px] [@media(max-width:640px)]:min-h-[340px]">
          {/* Decorative dashed trail */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox="0 0 400 400"
            fill="none"
          >
            <path
              d="M30 340 C 90 250, 150 300, 210 220 C 260 150, 310 170, 370 70"
              stroke="var(--accent-dark)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="2 14"
              opacity="0.55"
            />
          </svg>

          {aboutShots.map((shot) => (
            <div
              key={shot.src}
              className={`group absolute z-[1] transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-[5] hover:scale-[1.06] hover:rotate-[-1.5deg] hover:[animation:none] ${shot.slot}`}
            >
              <div
                className={`relative h-full w-full overflow-hidden border-3 border-[color-mix(in_srgb,var(--foreground)_14%,transparent)] bg-[var(--surface)] shadow-[0_10px_26px_-8px_color-mix(in_srgb,var(--primary)_32%,transparent)] ${shot.shape}`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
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

          {/* Tilted wiggle badge (replaces old "Little Steps, Big Dreams") */}
          <div className="animate-wiggle absolute -bottom-4 -left-2 z-[6] rounded-2xl border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--highlight)] p-4 shadow-[0_8px_20px_-6px_color-mix(in_srgb,var(--primary)_35%,transparent)] sm:left-2">
            <p className="text-2xl font-black text-[var(--foreground)]">
              Little
            </p>
            <p className="text-sm font-extrabold text-[var(--foreground)]">
              Steps, Big Dreams
            </p>
          </div>
        </div>

        {/* ---------- Text column (unchanged content, same structure) ---------- */}
        <div>
          <span className="inline-block rounded-full bg-[var(--surface)] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
            About Our School
          </span>

          <Heading level={2} className="mt-4 text-4xl leading-tight sm:text-5xl">
            A Place Where Every Child Can Shine.
          </Heading>

          <Paragraph className="mt-6 font-semibold">
            Childhood is a beautiful journey filled with curiosity, imagination
            and discovery. We believe children learn best when they feel safe,
            valued, encouraged and free to explore.
          </Paragraph>

          <Paragraph className="mt-4 font-semibold">
            Our learning environment encourages children to build independence,
            creativity, confidence and meaningful friendships.
          </Paragraph>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[var(--accent-dark)]"
                />
                <span className="text-sm font-bold text-[var(--foreground)]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/our-story"
            className="cartoon-btn mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-extrabold text-white"
          >
            Discover Our Story
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      {/* Keyframes for the per-tile float animations */}
      <style>{`
        @keyframes aboutFloatA {
          0%, 100% { transform: translateY(0) rotate(-4deg); }
          50%      { transform: translateY(-10px) rotate(-3deg); }
        }
        @keyframes aboutFloatB {
          0%, 100% { transform: translateY(0) rotate(10deg); }
          50%      { transform: translateY(-8px) rotate(11deg); }
        }
        @keyframes aboutFloatC {
          0%, 100% { transform: translateY(0) rotate(3deg); }
          50%      { transform: translateY(-12px) rotate(4deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          [class*="aboutFloat"] { animation: none !important; }
        }
      `}</style>
    </section>
  );
}