"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  Pause,
  Play,
} from "lucide-react";
import type { CarouselSlide } from "@/data/event";

interface HighlightCarouselProps {
  slides: CarouselSlide[];
}

/**
 * Interactive first-page highlight carousel matched to the event photos
 * (Warm Ivory, Soft Linen, Crimson Red, and Suit Charcoal). Uses flat shadow-free
 * containers on the main page with rounded borders on images and buttons.
 */
export function HighlightCarousel({ slides }: HighlightCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  const totalSlides = slides.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || totalSlides <= 1) {
      return;
    }

    const timer = window.setInterval(goToNext, 5000);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalSlides, goToNext]);

  const currentSlide = slides[activeIndex];
  if (!currentSlide) {
    return null;
  }

  return (
    <section
      aria-label="Birthday highlight carousel"
      className="rc-card-flat p-5 sm:p-6"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-bold text-white">
            Highlight {activeIndex + 1} / {totalSlides}
          </span>
          <h2 className="font-highlight text-lg font-bold text-[#1E1F24] sm:text-xl">
            Event Photo Carousel
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
            className="rc-btn-secondary inline-flex h-9 items-center gap-1.5 px-4 text-xs font-semibold"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Play</span>
              </>
            )}
          </button>

          <Link
            href={`/picture?category=${currentSlide.category}`}
            className="rc-btn-primary inline-flex h-9 items-center gap-1.5 px-4 text-xs font-semibold"
          >
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Category</span>
          </Link>
        </div>
      </div>

      {/* Main carousel viewport container without background shadow */}
      <div className="rc-surface-ivory p-4 sm:p-5">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#D8CBB8] bg-[#1E1F24] sm:aspect-[16/9]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.25 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={currentSlide.src}
                alt={currentSlide.alt}
                fill
                priority={activeIndex === 0}
                sizes="(max-width: 768px) 100vw, 1360px"
                className="rounded-3xl object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Left and right rounded navigation buttons */}
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous picture"
            className="btn btn-circle absolute left-3 top-1/2 z-10 -translate-y-1/2 border border-[#D8CBB8] bg-[#FAF6F0]/90 text-[#1E1F24] shadow-none backdrop-blur-sm hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white sm:left-5"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next picture"
            className="btn btn-circle absolute right-3 top-1/2 z-10 -translate-y-1/2 border border-[#D8CBB8] bg-[#FAF6F0]/90 text-[#1E1F24] shadow-none backdrop-blur-sm hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white sm:right-5"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Caption bar */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#D8CBB8] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="border border-[#1E1F24] bg-[#1E1F24] px-2.5 py-1 font-highlight text-xs font-semibold uppercase text-[#FAF6F0]">
                {currentSlide.category}
              </span>
              <h3 className="font-highlight text-base font-bold text-[#1E1F24] sm:text-lg">
                {currentSlide.title}
              </h3>
            </div>
            <p className="text-sm text-[#1E1F24]/85">{currentSlide.caption}</p>
          </div>

          {/* Rounded slide indicators */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Select carousel slide"
          >
            {slides.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Select slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-3 rounded-full transition-all duration-200 ${
                    isSelected
                      ? "w-8 bg-[#B21D2E]"
                      : "w-3 bg-[#D8CBB8] hover:bg-[#1E1F24]"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
