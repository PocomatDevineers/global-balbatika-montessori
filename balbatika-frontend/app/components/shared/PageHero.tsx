import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { Heading } from "../ui/Heading";
import { Paragraph } from "../ui/Paragraph";

interface PageHeroProps {
  title: string;
  description: string;
  image?: string;
}

export function PageHero({
  title,
  description,
  image = "/images/hero.jpg",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-24 sm:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, var(--surface), color-mix(in srgb, var(--surface) 80%, transparent), transparent)",
        }}
      />

      <div className="container relative mx-auto px-5">
        <div className="max-w-3xl">
          <div className="mb-6 flex items-center gap-2 text-sm font-bold text-[var(--foreground)]/70">
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-[var(--primary)]"
            >
              <Home size={15} />
              Home
            </Link>
            <ChevronRight size={15} />
            <span className="text-[var(--foreground)]">{title}</span>
          </div>

          <Heading
            level={1}
            className="text-4xl leading-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </Heading>

          <Paragraph className="mt-5 max-w-2xl text-lg font-semibold">
            {description}
          </Paragraph>
        </div>
      </div>
    </section>
  );
}