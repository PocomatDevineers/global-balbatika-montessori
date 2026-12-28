import type { Metadata } from "next";
import { Hero } from "./components/section/Hero";
import { AboutPreview } from "./components/section/AboutPreview";
import { LearningApproach } from "./components/section/LearningApproach";
import { AdventureSection } from "./components/section/AdventureSection";
import { TeachersSection } from "./components/section/TeachersSection";
import { GallerySection } from "./components/section/GallerySection";
import { NoticeSection } from "./components/section/NoticeSection";
import { CTASection } from "./components/section/CTA_Section";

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
      <GallerySection />
      <NoticeSection />
      <CTASection />
    </>
  );
}