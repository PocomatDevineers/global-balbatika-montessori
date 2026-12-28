import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeading } from "../components/shared/SectionHeading";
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

      <section className="bg-[#FFF9ED] py-20 lg:py-28">
        <div className="container mx-auto px-5">
          <SectionHeading
            eyebrow="Our Happy Moments"
            title="Memories Worth Sharing."
            description="Explore the activities and experiences that bring our learning environment to life."
          />

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
            {galleryImages.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-green-50">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 45vw, 30vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                    {item.category}
                  </span>

                  <h2 className="mt-2 text-sm font-bold text-[#183D32] sm:text-base">
                    {item.title}
                  </h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}