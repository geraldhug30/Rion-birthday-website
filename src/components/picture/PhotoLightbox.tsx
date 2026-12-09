"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { CATEGORY_METADATA } from "@/data/event";
import type { PhotoItem } from "@/types/gallery";

interface PhotoLightboxProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (nextIndex: number) => void;
}

/**
 * Accessible full-view picture modal styled with the photo-matched Crimson & Warm Ivory palette.
 * Supports keyboard navigation (`Escape`, `ArrowLeft`, `ArrowRight`) and safe saving.
 */
export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onSelectIndex,
}: PhotoLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
      } else if (event.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (!isOpen || !activePhoto || activeIndex === null) {
    return null;
  }

  const categoryLabel = CATEGORY_METADATA[activePhoto.category].label;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={activePhoto.alt}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1F24]/80 p-4 backdrop-blur-sm sm:p-6"
        onClick={onClose}
      >
        <div
          className="rc-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden p-4 sm:p-6"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Top toolbar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-[#B21D2E] bg-[#B21D2E] px-3 py-1 font-highlight text-xs font-bold text-white">
                {categoryLabel}
              </span>
              <span className="font-highlight text-xs font-semibold text-[#1E1F24] sm:text-sm">
                Picture {activeIndex + 1} of {photos.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={activePhoto.src}
                download={activePhoto.filename}
                className="rc-btn-secondary inline-flex h-9 items-center gap-1.5 px-4 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Picture</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close picture view"
                className="btn btn-circle btn-sm border border-[#D8CBB8] bg-[#FAF6F0] text-[#1E1F24] hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image viewport */}
          <div className="rc-surface-ivory relative flex min-h-[300px] flex-1 items-center justify-center p-3 sm:min-h-[460px]">
            <div className="relative h-[56vh] w-full overflow-hidden rounded-2xl sm:h-[64vh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 960px"
                className="rounded-2xl object-contain"
              />
            </div>

            {photos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onSelectIndex((activeIndex - 1 + photos.length) % photos.length)
                  }
                  aria-label="Previous picture"
                  className="btn btn-circle absolute left-4 top-1/2 -translate-y-1/2 border border-[#D8CBB8] bg-[#FAF6F0]/90 text-[#1E1F24] shadow-md hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
                  aria-label="Next picture"
                  className="btn btn-circle absolute right-4 top-1/2 -translate-y-1/2 border border-[#D8CBB8] bg-[#FAF6F0]/90 text-[#1E1F24] shadow-md hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>

          {/* Caption */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-sm text-[#1E1F24]">{activePhoto.caption}</p>
            <span className="font-highlight text-xs text-[#1E1F24]/75">
              {activePhoto.filename}
            </span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
