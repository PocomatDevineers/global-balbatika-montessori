import type { Metadata } from "next";
import { Hero } from "./components/section/Hero";
import { AboutPreview } from "./components/section/AboutPreview";
import { LearningApproach } from "./components/section/LearningApproach";
import { AdventureSection } from "./components/section/AdventureSection";
import { TeachersSection } from "./components/section/TeachersSection";

import { NoticeSection } from "./components/section/NoticeSection";
import { CTASection } from "./components/section/CTA_Section";
import Gallery from "./components/ui/Gallery";
import { galleryImages } from "./lib/data";

export const metadata: Metadata = {
  title: "Global Balbatika Montessori | Learn, Play & Discover",
  description:
    "Discover Global Balbatika Montessori, a joyful learning environment where children explore, create and grow.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <LearningApproach />
      <AdventureSection />
      <TeachersSection />
      <Gallery
        images={galleryImages}
        limit={8}
        showHeading={true}
        showViewAll={true}
      />
      <NoticeSection />
      <CTASection />
    </>
  );
}