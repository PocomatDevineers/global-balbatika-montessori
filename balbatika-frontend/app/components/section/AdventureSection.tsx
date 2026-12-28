import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Lightbulb, Music, Star } from "lucide-react";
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

        <div className="relative mx-auto w-full max-w-lg">
          <div className="cartoon-border relative aspect-[4/4.5] overflow-hidden rounded-[2.5rem] bg-[var(--background)]">
            <Image
              src="/images/gallery/gallery-3.jpg"
              alt="Children exploring and enjoying outdoor activities"
              fill
              sizes="(max-width: 1024px) 90vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}