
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

      <section className="overflow-hidden bg-[#FFF9ED] py-16 sm:py-20 lg:py-28">
        <div className="container mx-auto px-5">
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

          <div className="mt-14 text-center">
            <p className="text-sm font-semibold text-[#183D32]/60">
              Every picture tells a little story of learning, friendship and joy. ❤️
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
