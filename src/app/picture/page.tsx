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
        <section className="rc-card rc-hero p-6 sm:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <div className="rc-eyebrow">
                <Camera className="h-4 w-4" aria-hidden="true" />
                <span>Complete Event Gallery</span>
              </div>
              <h1 className="text-4xl font-black text-rion-charcoal sm:text-5xl">
                Birthday Pictures
              </h1>
              <p className="max-w-[62ch] text-base text-rion-muted sm:text-lg">
                Every picture from {CELEBRANT_INFO.name}&apos;s 7th birthday at{" "}
                {CELEBRANT_INFO.venue} is posted here. Select a category or click
                any picture to open a large view.
              </p>
            </div>

            <div className="rc-surface-ivory shrink-0 self-start px-6 py-4 text-left md:self-center">
              <p className="text-2xl font-bold text-rion-charcoal">
                {initialData.counts.all}
              </p>
              <p className="text-xs font-bold text-rion-muted">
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
