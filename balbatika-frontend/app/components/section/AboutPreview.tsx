import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

const highlights = [
  "Child-centered learning experiences",
  "A caring and encouraging environment",
  "Creative and hands-on activities",
  "Learning at every child's own pace",
];

export function AboutPreview() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--background)] py-20 lg:py-28">
      <div className="container mx-auto grid items-center gap-14 px-5 lg:grid-cols-2">
        <div className="relative">
          <div className="cartoon-border relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-[var(--surface)]">
            <Image
              src="/images/school.jpg"
              alt="Global Balbatika Montessori learning environment"
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="cartoon-border animate-wiggle absolute -bottom-6 -right-3 rounded-2xl bg-[var(--highlight)] p-5 sm:right-5">
            <p className="text-2xl font-black text-[var(--foreground)]">
              Little
            </p>
            <p className="text-sm font-extrabold text-[var(--foreground)]">
              Steps, Big Dreams
            </p>
          </div>
        </div>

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
    </section>
  );
}