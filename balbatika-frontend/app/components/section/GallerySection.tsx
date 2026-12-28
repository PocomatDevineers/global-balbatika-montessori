import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "../shared/SectionHeading";
import { galleryImages } from "@/app/lib/data";

export function GallerySection() {
  return (
    <section className="border-b-3 border-[color-mix(in_srgb,var(--foreground)_10%,transparent)] bg-[var(--surface)] py-20 lg:py-28">
      <div className="container mx-auto px-5">
        <SectionHeading
          eyebrow="Little Moments, Big Memories"
          title="A Glimpse Into Our Happy World."
          description="Explore the creativity, discoveries and joyful moments that make every school day special."
        />

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-7">
          {galleryImages.map((item, index) => (
            <div
              key={item.id}
              className={`cartoon-card group relative overflow-hidden rounded-[2rem] bg-[var(--surface-green)] ${
                index === 0 || index === 5
                  ? "aspect-[4/5]"
                  : "aspect-[4/5] md:aspect-[5/4]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 45vw, 30vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--foreground)_60%,transparent)] via-transparent to-transparent opacity-80" />

              <div className="absolute bottom-0 left-0 right-0 p-4 text-white sm:p-6">
                <span className="inline-block rounded-full bg-[var(--highlight)] px-3 py-1 text-xs font-extrabold text-[var(--foreground)]">
                  {item.category}
                </span>

                <h3 className="mt-2 text-sm font-black sm:text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="cartoon-btn inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-extrabold text-white"
          >
            Explore Full Gallery
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}