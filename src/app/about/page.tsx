import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Camera, Heart, Sparkles } from "lucide-react";
import { ABOUT_STORY, CELEBRANT_INFO } from "@/data/event";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "About",
  description: `Simple birthday biography and portraits of ${CELEBRANT_INFO.name}.`,
};

/**
 * About Page (`/about`)
 * Presents a simple, heartfelt biography of Rion Ibay Hug in ASD-STE100 English
 * paired with curated celebrant portraits using the photo-matched Crimson & Warm Ivory palette.
 */
export default function AboutPage() {
  return (
    <div className="space-y-10 sm:space-y-14">
      {/* Header & Main Biography */}
      <MotionReveal>
        <section className="rc-card p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-semibold text-white">
                <Heart className="h-4 w-4" aria-hidden="true" />
                <span>Celebrant Biography</span>
              </div>

              <div className="space-y-2">
                <h1 className="font-highlight text-3xl font-bold text-[#1E1F24] sm:text-4xl">
                  {ABOUT_STORY.headline}
                </h1>
                <p className="font-highlight text-sm font-semibold text-[#B21D2E] sm:text-base">
                  {ABOUT_STORY.subtitle}
                </p>
              </div>

              <div className="rc-surface-ivory space-y-4 p-5 sm:p-6">
                {ABOUT_STORY.paragraphs.map((sentence, idx) => (
                  <p
                    key={idx}
                    className="text-base leading-relaxed text-[#1E1F24]"
                  >
                    {sentence}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/picture?category=rion"
                  className="rc-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>View Rion&apos;s Pictures</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/"
                  className="rc-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold"
                >
                  <span>Return Home</span>
                </Link>
              </div>
            </div>

            {/* Portrait Stack */}
            <div className="space-y-5 lg:col-span-5">
              <div className="rc-surface-ivory p-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-[#D8CBB8]">
                  <Image
                    src="/photos/rion/12.JPG"
                    alt="Rion Ibay Hug standing next to the Monkey D. Luffy birthday figure."
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="rounded-3xl object-cover object-top"
                  />
                </div>
                <p className="mt-3 px-1 font-highlight text-xs font-semibold text-[#1E1F24]">
                  Rion stands beside Monkey D. Luffy on his 7th birthday stage.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rc-surface-ivory p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D8CBB8]">
                    <Image
                      src="/photos/rion/1.JPG"
                      alt="Rion Ibay Hug seated in a wooden chair in his birthday suit."
                      fill
                      sizes="(max-width: 1024px) 45vw, 240px"
                      className="rounded-2xl object-cover object-top"
                    />
                  </div>
                </div>

                <div className="rc-surface-ivory p-3">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#D8CBB8]">
                    <Image
                      src="/photos/rion/5.JPG"
                      alt="Rion Ibay Hug smiling softly by the wooden balcony rail."
                      fill
                      sizes="(max-width: 1024px) 45vw, 240px"
                      className="rounded-2xl object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Milestones */}
      <MotionReveal delay={0.08}>
        <section aria-labelledby="milestones-heading" className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block border border-[#1E1F24] bg-[#1E1F24] px-3.5 py-1.5 font-highlight text-xs font-semibold text-[#FAF6F0]">
              Timeline
            </span>
            <h2
              id="milestones-heading"
              className="font-highlight text-2xl font-bold text-[#1E1F24] sm:text-3xl"
            >
              Life Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ABOUT_STORY.milestones.map((item) => (
              <article
                key={item.date}
                className="rc-card rc-card-hover flex flex-col justify-between gap-4 p-6"
              >
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 border border-[#B21D2E] bg-[#B21D2E] px-3 py-1 font-highlight text-xs font-bold text-white">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.date}</span>
                  </div>
                  <h3 className="font-highlight text-lg font-bold text-[#1E1F24]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#1E1F24]/90">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* Celebrant Quick Facts */}
      <MotionReveal delay={0.12}>
        <section className="rc-card p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="rc-surface-ivory p-3.5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-[#D8CBB8]">
                  <Image
                    src="/photos/rion/17.JPG"
                    alt="Rion Ibay Hug standing outdoors on the garden path with family."
                    fill
                    sizes="(max-width: 768px) 100vw, 440px"
                    className="rounded-3xl object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-5 md:col-span-7">
              <div className="inline-flex items-center gap-2 border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-semibold text-white">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Celebrant Summary</span>
              </div>

              <h2 className="font-highlight text-2xl font-bold text-[#1E1F24]">
                Special Facts About {CELEBRANT_INFO.name}
              </h2>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rc-surface-ivory p-4">
                  <dt className="text-xs font-medium uppercase text-[#1E1F24]/70">
                    Full Name
                  </dt>
                  <dd className="mt-1 font-highlight text-sm font-bold text-[#1E1F24]">
                    {CELEBRANT_INFO.name}
                  </dd>
                </div>
                <div className="rc-surface-ivory p-4">
                  <dt className="text-xs font-medium uppercase text-[#1E1F24]/70">
                    Birth Date
                  </dt>
                  <dd className="mt-1 font-highlight text-sm font-bold text-[#1E1F24]">
                    {CELEBRANT_INFO.birthDate}
                  </dd>
                </div>
                <div className="rc-surface-ivory p-4">
                  <dt className="text-xs font-medium uppercase text-[#1E1F24]/70">
                    Birthday Theme
                  </dt>
                  <dd className="mt-1 font-highlight text-sm font-bold text-[#1E1F24]">
                    {CELEBRANT_INFO.theme}
                  </dd>
                </div>
                <div className="rc-surface-ivory p-4">
                  <dt className="text-xs font-medium uppercase text-[#1E1F24]/70">
                    Celebration Place
                  </dt>
                  <dd className="mt-1 font-highlight text-sm font-bold text-[#1E1F24]">
                    {CELEBRANT_INFO.venue}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
