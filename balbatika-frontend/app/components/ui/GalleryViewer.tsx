"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";
import type { GalleryImage } from "@/app/lib/data";

interface GalleryViewerProps {
  images: GalleryImage[];
  slider?: boolean;
}

// Small deterministic "random" tilt per index — feels organic, not chaotic
const tilts = ["rotate-[-1.5deg]", "rotate-[1deg]", "rotate-[-0.8deg]", "rotate-[1.8deg]", "rotate-[-1.2deg]", "rotate-[0.6deg]"];
const tapeColors = ["bg-[var(--primary)]/55", "bg-[var(--highlight)]/75", "bg-[var(--accent)]/60", "bg-[var(--secondary)]/55]"];

export default function GalleryViewer({
  images,
  slider = false,
}: GalleryViewerProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleCount = 6;
  const maxIndex = Math.max(0, images.length - visibleCount);

  const nextSlide = () => {
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const previousSlide = () => {
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  const closeViewer = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closeViewer, showNext, showPrevious]);

  if (!images.length) {
    return (
      <div className="mx-auto max-w-md rounded-[2rem_2rem_2rem_4.5rem] border-3 border-dashed border-[var(--foreground)]/20 bg-[var(--surface)] px-6 py-12 text-center">
        <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--highlight)]">
          <Sparkles size={22} className="text-[var(--foreground)]" />
        </span>
        <p className="text-sm font-extrabold text-[var(--foreground)]">
          No memories to show yet
        </p>
        <p className="mt-2 text-xs font-semibold text-[var(--foreground)]/60">
          Come back soon — we're always making new ones!
        </p>
      </div>
    );
  }

  const visibleImages = slider
    ? images.slice(startIndex, startIndex + visibleCount)
    : images;

  return (
    <>
      <div className="relative">
        {/* ===== Scrapbook wall grid ===== */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {visibleImages.map((image, index) => {
            const actualIndex = slider ? startIndex + index : index;
            const tilt = tilts[index % tilts.length];
            const tape = tapeColors[index % tapeColors.length];

            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedIndex(actualIndex)}
                className={`group relative ${tilt} transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:z-10 hover:rotate-0 hover:scale-[1.03]`}
                aria-label={`Open image ${actualIndex + 1}`}
              >
                {/* Tape strip — top center, masked for torn look */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-2 left-1/2 z-20 h-4 w-14 -translate-x-1/2 rotate-[-3deg] [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] ${tape}`}
                />

                {/* Paper-white frame — asymmetric rounded corner */}
                <div className="relative overflow-hidden rounded-[1.25rem_1.25rem_1.25rem_2.5rem] border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] p-2.5 shadow-[0_10px_26px_-10px_color-mix(in_srgb,var(--primary)_32%,transparent)]">
                  {/* Photo */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[0.9rem_0.9rem_0.9rem_2rem] bg-[var(--surface)]">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.08]"
                    />

                    {/* Hover veil + zoom icon */}
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[var(--foreground)]/55 via-transparent to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--background)]/80 bg-[var(--background)]/95 text-base font-black text-[var(--foreground)] shadow-[0_6px_14px_-4px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:rotate-45">
                        ↗
                      </span>
                    </div>
                  </div>

                  {/* Polaroid caption bar */}
                  <div className="flex items-center justify-between px-1 pb-0.5 pt-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-[var(--foreground)]/60">
                      Moment
                    </span>
                    <span className="text-[10px] font-black tracking-[0.12em] text-[var(--accent-dark)]">
                      {String(actualIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ===== Slider arrows (homepage only) ===== */}
        {slider && images.length > visibleCount && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous images"
              className="cartoon-btn absolute -left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] text-[var(--foreground)] shadow-[0_6px_16px_-4px_color-mix(in_srgb,var(--primary)_35%,transparent)] transition-transform duration-150 hover:-translate-y-[calc(50%+2px)] hover:rotate-[-6deg] sm:-left-4"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next images"
              className="cartoon-btn absolute -right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-3 border-[color-mix(in_srgb,var(--foreground)_12%,transparent)] bg-[var(--background)] text-[var(--foreground)] shadow-[0_6px_16px_-4px_color-mix(in_srgb,var(--primary)_35%,transparent)] transition-transform duration-150 hover:-translate-y-[calc(50%+2px)] hover:rotate-[6deg] sm:-right-4"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>

      {/* ===== Lightbox ===== */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--foreground)]/92 p-3 backdrop-blur-md sm:p-8"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          {/* Close */}
          <button
            type="button"
            onClick={closeViewer}
            aria-label="Close viewer"
            className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--background)]/25 bg-[var(--background)]/10 text-[var(--background)] backdrop-blur-sm transition-transform duration-150 hover:scale-105 hover:rotate-90 sm:right-6 sm:top-6"
          >
            <X size={22} />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--background)]/25 bg-[var(--background)]/10 text-[var(--background)] backdrop-blur-sm transition-transform duration-150 hover:-translate-y-[calc(50%+2px)] hover:scale-105 sm:left-6 sm:h-14 sm:w-14"
          >
            <ChevronLeft size={26} />
          </button>

          {/* Framed photo */}
          <div
            className="flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative max-h-[88vh] max-w-[92vw] rounded-[1.5rem_1.5rem_1.5rem_3rem] border-3 border-[var(--background)]/90 bg-[var(--background)] p-2.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <Image
                key={selectedIndex}
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                width={images[selectedIndex].width}
                height={images[selectedIndex].height}
                sizes="92vw"
                priority
                className="max-h-[78vh] w-auto rounded-[1rem_1rem_1rem_2.25rem] object-contain"
              />

              {/* Caption bar */}
              <div className="flex items-center justify-between gap-4 px-2 pb-0.5 pt-3">
                <p className="line-clamp-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[var(--foreground)]/70">
                  {images[selectedIndex].alt}
                </p>
                <span className="shrink-0 rounded-full bg-[var(--highlight)] px-2.5 py-1 text-[11px] font-black tracking-[0.12em] text-[var(--foreground)]">
                  {selectedIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--background)]/25 bg-[var(--background)]/10 text-[var(--background)] backdrop-blur-sm transition-transform duration-150 hover:-translate-y-[calc(50%+2px)] hover:scale-105 sm:right-6 sm:h-14 sm:w-14"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </>
  );
}