
import Link from "next/link";
import GalleryViewer from "./GalleryViewer";
import type { GalleryImage } from "@/app/lib/data";

interface GalleryProps {
  images: GalleryImage[];
  limit?: number;
  showHeading?: boolean;
  showViewAll?: boolean;
}

export default function Gallery({
  images,
  limit,
  showHeading = true,
  showViewAll = false,
}: GalleryProps) {
  const displayedImages =
    typeof limit === "number"
      ? images.slice(0, limit)
      : images;

  return (
    <section className="w-full bg-white px-2 py-8 sm:px-4">
      <div className="mx-auto max-w-7xl">

        {showHeading && (
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">
                Our Gallery
              </h2>

              <p className="mt-2 text-gray-600">
                Explore beautiful moments at Global Balbatika Montessori.
              </p>
            </div>

            {showViewAll && (
              <Link
                href="/gallery"
                className="hidden font-semibold text-blue-600 hover:text-blue-800 sm:block"
              >
                View All →
              </Link>
            )}
          </div>
        )}

        <GalleryViewer
          images={displayedImages}
          slider={typeof limit === "number"}
        />

        {showViewAll && (
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/gallery"
              className="font-semibold text-blue-600 hover:text-blue-800"
            >
              View All Photos →
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}
