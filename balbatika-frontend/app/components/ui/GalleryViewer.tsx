
"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryImage } from "@/app/lib/data";

interface GalleryViewerProps {
  images: GalleryImage[];
  slider?: boolean;
}

export default function GalleryViewer({
  images,
  slider = false,
}: GalleryViewerProps) {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Number of images visible in the homepage slider at one time.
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
      prev === null
        ? null
        : (prev - 1 + images.length) % images.length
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
      <p className="py-10 text-center text-gray-500">
        No gallery images available.
      </p>
    );
  }

  const visibleImages = slider
    ? images.slice(startIndex, startIndex + visibleCount)
    : images;

  return (
    <>
      <div className="relative">
        {/* Same mosaic layout on homepage and gallery page */}
        <div className="gallery-mosaic">
          {visibleImages.map((image, index) => {
            const actualIndex = slider ? startIndex + index : index;

            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedIndex(actualIndex)}
                className={`gallery-mosaic-item gallery-item-${index % 10}`}
                style={{
                  animationDelay: `${Math.min(index * 60, 800)}ms`,
                }}
                aria-label={`Open image ${actualIndex + 1}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="gallery-mosaic-image"
                />

                <span className="gallery-mosaic-overlay">
                  <span className="gallery-mosaic-icon">↗</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Slider arrows appear only on the homepage */}
        {slider && images.length > visibleCount && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous images"
              className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white shadow-lg transition hover:bg-black"
            >
              <ChevronLeft size={25} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next images"
              className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-3 text-white shadow-lg transition hover:bg-black"
            >
              <ChevronRight size={25} />
            </button>
          </>
        )}
      </div>

      {/* Fullscreen image viewer */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-8"
          onClick={closeViewer}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <button
            type="button"
            onClick={closeViewer}
            className="absolute right-4 top-4 z-50 text-white transition hover:text-gray-300"
            aria-label="Close viewer"
          >
            <X size={32} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            className="absolute left-2 top-1/2 z-50 -translate-y-1/2 text-white transition hover:text-gray-300 sm:left-5"
            aria-label="Previous image"
          >
            <ChevronLeft size={42} />
          </button>

          <div
            className="flex h-full w-full items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              key={selectedIndex}
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              width={images[selectedIndex].width}
              height={images[selectedIndex].height}
              sizes="95vw"
              priority
              className="h-auto w-auto max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            className="absolute right-2 top-1/2 z-50 -translate-y-1/2 text-white transition hover:text-gray-300 sm:right-5"
            aria-label="Next image"
          >
            <ChevronRight size={42} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white">
            {selectedIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}
