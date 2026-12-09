import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { CELEBRANT_INFO } from "@/data/event";
import { queryPaginatedPhotos } from "@/lib/photos";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { PictureGallery } from "@/components/picture/PictureGallery";

export const metadata: Metadata = {
  title: "Picture",
  description: `All pictures from the 7th birthday celebration of ${CELEBRANT_INFO.name} on ${CELEBRANT_INFO.eventDate}.`,
};

interface PicturePageProps {
  searchParams: Promise<{ category?: string; page?: string }>;
}

/**
 * Picture Page (`/picture`)
 * Displays all 194 birthday pictures organized by category with lightbox viewing.
 */
export default async function PicturePage({ searchParams }: PicturePageProps) {
  const resolvedParams = await searchParams;
  const initialData = queryPaginatedPhotos({
    category: resolvedParams.category,
    page: resolvedParams.page,
    limit: "30",
  });

  return (
    <div className="space-y-8 sm:space-y-10">
      <MotionReveal>
        <section className="rc-card p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-semibold text-white">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Complete Event Gallery</span>
              </div>
              <h1 className="font-highlight text-3xl font-bold text-[#1E1F24] sm:text-4xl">
                Birthday Pictures
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#1E1F24]/90 sm:text-base">
                Every picture from {CELEBRANT_INFO.name}&apos;s 7th birthday at{" "}
                {CELEBRANT_INFO.venue} is posted here. Select a category or click
                any picture to open a large view.
              </p>
            </div>

            <div className="rc-surface-ivory shrink-0 px-6 py-4 text-center">
              <p className="font-highlight text-2xl font-bold text-[#1E1F24]">
                {initialData.counts.all}
              </p>
              <p className="font-highlight text-xs font-semibold text-[#1E1F24]/80">
                Total Pictures
              </p>
            </div>
          </div>
        </section>
      </MotionReveal>

      <PictureGallery initialData={initialData} />
    </div>
  );
}
