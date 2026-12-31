import type { Metadata } from "next";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
import Gallery from "../components/ui/Gallery";
import { galleryImages } from "../lib/data";

export const metadata: Metadata = {
  title: "Gallery | Global Balbatika Montessori",
  description:
    "Explore learning activities, creative moments and adventures at Global Balbatika Montessori.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Our Gallery"
        description="A collection of little moments, joyful experiences and wonderful discoveries."
      />

      <section className="relative overflow-hidden border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-16 sm:py-20 lg:py-28">
        {/* Soft corner washes — matches the rest of the site */}
        <div className="pointer-events-none absolute -right-32 top-16 h-80 w-80 rounded-full bg-[var(--highlight)] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-[var(--secondary)] opacity-25 blur-3xl" />

        <div className="container relative mx-auto px-5">
          <SectionHeading
            eyebrow="Our Happy Moments"
            title="Memories Worth Sharing."
            description="Explore the activities and experiences that bring our learning environment to life."
          />

          <div className="mt-12">
            <Gallery
              images={galleryImages}
              showHeading={false}
              showViewAll={false}
            />
          </div>

          <div className="mt-14 flex flex-col items-center gap-3 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--background)] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent-dark)]">
              ✦ Every picture tells a story
            </span>
            <p className="max-w-md text-sm font-semibold text-[var(--foreground)]/60">
              Learning, friendship and joy — captured one little moment at a
              time.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}