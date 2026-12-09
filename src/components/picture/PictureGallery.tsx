"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Expand, Images, Loader2 } from "lucide-react";
import { CATEGORY_METADATA } from "@/data/event";
import { PhotoLightbox } from "@/components/picture/PhotoLightbox";
import type {
  PaginatedPhotosResponse,
  PhotoFilter,
  PhotoItem,
} from "@/types/gallery";

interface PictureGalleryProps {
  initialData: PaginatedPhotosResponse;
}

const FILTER_ORDER: PhotoFilter[] = [
  "all",
  "rion",
  "venue",
  "party",
  "traditions",
  "guests",
];

/**
 * Interactive birthday gallery displaying all 194 pictures across 5 categories
 * styled with the photo-matched Crimson & Warm Ivory palette.
 */
export function PictureGallery({ initialData }: PictureGalleryProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<PhotoFilter>(
    initialData.category
  );
  const [photos, setPhotos] = useState<PhotoItem[]>(initialData.items);
  const [page, setPage] = useState<number>(initialData.page);
  const [total, setTotal] = useState<number>(initialData.total);
  const [totalPages, setTotalPages] = useState<number>(initialData.totalPages);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [, startTransition] = useTransition();

  async function fetchCategory(category: PhotoFilter, limit = 30) {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch(
        `/api/photos?category=${encodeURIComponent(category)}&page=1&limit=${limit}`,
        { method: "GET" }
      );
      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = (await response.json()) as PaginatedPhotosResponse;
      setActiveCategory(data.category);
      setPhotos(data.items);
      setPage(data.page);
      setTotal(data.total);
      setTotalPages(data.totalPages);
      setLightboxIndex(null);

      startTransition(() => {
        const nextUrl =
          data.category === "all"
            ? "/picture"
            : `/picture?category=${encodeURIComponent(data.category)}`;
        router.replace(nextUrl, { scroll: false });
      });
    } catch {
      setErrorMessage("Could not load pictures. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleLoadMore() {
    if (isLoading || page >= totalPages) {
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const nextPage = page + 1;
      const response = await fetch(
        `/api/photos?category=${encodeURIComponent(activeCategory)}&page=${nextPage}&limit=30`,
        { method: "GET" }
      );
      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = (await response.json()) as PaginatedPhotosResponse;
      setPhotos((prev) => {
        const seen = new Set(prev.map((item) => item.id));
        const additions = data.items.filter((item) => !seen.has(item.id));
        return [...prev, ...additions];
      });
      setPage(data.page);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch {
      setErrorMessage("Could not load more pictures. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleShowAllInCategory() {
    await fetchCategory(activeCategory, 250);
  }

  const activeMeta = CATEGORY_METADATA[activeCategory];

  return (
    <div className="space-y-8">
      {/* Category Filter Toolbar */}
      <section aria-label="Picture category filters" className="rc-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <h2 className="font-highlight text-lg font-bold text-[#1E1F24]">
              {activeMeta.label} ({total})
            </h2>
            <p className="text-sm text-[#1E1F24]/85">{activeMeta.description}</p>
          </div>

          <span className="self-start border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-bold text-white md:self-auto">
            Showing {photos.length} of {total}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {FILTER_ORDER.map((filterKey) => {
            const meta = CATEGORY_METADATA[filterKey];
            const count = initialData.counts[filterKey];
            const isSelected = activeCategory === filterKey;

            return (
              <button
                key={filterKey}
                type="button"
                disabled={isLoading}
                onClick={() => void fetchCategory(filterKey)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-highlight text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  isSelected
                    ? "border-[#B21D2E] bg-[#B21D2E] text-white"
                    : "border-[#D8CBB8] bg-[#FAF6F0] text-[#1E1F24] hover:border-[#1E1F24] hover:bg-[#1E1F24] hover:text-[#FAF6F0]"
                }`}
              >
                <span>{meta.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isSelected
                      ? "bg-[#1E1F24] text-white"
                      : "bg-[#F1E8DC] text-[#1E1F24]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {errorMessage ? (
        <div
          role="alert"
          className="rc-surface-ivory border-2 border-[#B21D2E] p-4 text-center font-highlight text-sm font-semibold text-[#1E1F24]"
        >
          {errorMessage}
        </div>
      ) : null}

      {/* Pictures Grid */}
      <section aria-label="Birthday picture grid">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo, index) => (
            <article
              key={photo.id}
              className="rc-card rc-card-hover group flex flex-col p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Open ${photo.alt}`}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D8CBB8] bg-[#FAF6F0] text-left focus:outline-none focus:ring-2 focus:ring-[#B21D2E]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  loading={index < 6 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                  className="rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#D8CBB8] bg-[#FAF6F0]/90 px-3 py-1 font-highlight text-[11px] font-semibold text-[#1E1F24] backdrop-blur-sm">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Open</span>
                </span>
              </button>

              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <span className="border border-[#1E1F24] bg-[#1E1F24] px-2.5 py-1 font-highlight text-[11px] font-semibold uppercase text-[#FAF6F0]">
                  {CATEGORY_METADATA[photo.category].label}
                </span>
                <span className="font-highlight text-xs text-[#1E1F24]/75">
                  #{index + 1} • {photo.filename}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Pagination Controls */}
      {photos.length < total ? (
        <div className="rc-card flex flex-wrap items-center justify-center gap-3 p-6">
          <button
            type="button"
            disabled={isLoading}
            onClick={() => void handleLoadMore()}
            className="rc-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Images className="h-4 w-4" aria-hidden="true" />
            )}
            <span>Load More Pictures</span>
          </button>

          <button
            type="button"
            disabled={isLoading}
            onClick={() => void handleShowAllInCategory()}
            className="rc-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold disabled:opacity-60"
          >
            <span>Show All {total} Pictures</span>
          </button>
        </div>
      ) : null}

      <PhotoLightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
