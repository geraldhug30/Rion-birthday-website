import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Camera,
  Clock,
  Compass,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import {
  CATEGORY_METADATA,
  CELEBRANT_INFO,
  HERO_CAROUSEL_SLIDES,
} from "@/data/event";
import { getCategoryHighlights, getPhotoCounts } from "@/lib/photos";
import { PHOTO_CATEGORIES } from "@/types/gallery";
import { HighlightCarousel } from "@/components/home/HighlightCarousel";
import { MotionReveal } from "@/components/ui/MotionReveal";

/**
 * Home Page (`/`)
 * Highlights Rion Ibay Hug's past 7th birthday celebration (October 3, 2026)
 * using a photo-matched Warm Ivory, Soft Linen, Crimson Red, and Suit Charcoal palette
 * with zero background shadows on the main page and rounded images/buttons.
 */
export default function HomePage() {
  const counts = getPhotoCounts();
  const categoryHighlights = getCategoryHighlights();

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero Section (no background shadow) */}
      <MotionReveal>
        <section className="rc-card-flat rc-hero p-6 sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-7">
              <div className="rc-eyebrow flex-wrap">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Birthday Celebration</span>
                <span aria-hidden="true">•</span>
                <span>{CELEBRANT_INFO.eventDate}</span>
              </div>

              <div className="space-y-4">
                <h1 className="text-5xl font-black tracking-tight text-rion-charcoal sm:text-6xl lg:text-7xl">
                  {CELEBRANT_INFO.name}
                </h1>
                <p className="text-base font-bold text-rion-crimson sm:text-lg">
                  {CELEBRANT_INFO.eventAge} • {CELEBRANT_INFO.theme} Theme
                </p>
                <p className="max-w-[52ch] text-base text-rion-muted sm:text-lg">
                  This website highlights the happy 7th birthday event of Rion
                  Ibay Hug. Family and friends celebrated at Cubo Angelo Resort
                  on October 3, 2026.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/picture"
                  className="rc-btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm font-bold"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  <span>View All {counts.all} Pictures</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <Link
                  href="/about"
                  className="rc-btn-secondary inline-flex items-center gap-2 px-6 py-3 text-sm font-bold"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span>Read About Rion</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rc-surface-ivory p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-rion-sand">
                  <Image
                    src="/photos/rion/8.JPG"
                    alt="Portrait of Rion Ibay Hug in a red and black birthday suit at Cubo Angelo Resort."
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="rounded-xl object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-rion-sand px-1 pt-3">
                  <span className="text-xs font-bold text-rion-charcoal">
                    Celebrant: {CELEBRANT_INFO.name}
                  </span>
                  <span className="rounded-md bg-rion-linen px-3 py-1 text-xs font-bold text-rion-wine">
                    Age 7
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* First-Page Carousel */}
      <MotionReveal delay={0.05}>
        <HighlightCarousel slides={HERO_CAROUSEL_SLIDES} />
      </MotionReveal>

      {/* Event Details Grid (flat cards, no background shadow) */}
      <MotionReveal delay={0.08}>
        <section aria-labelledby="event-details-heading" className="rc-section space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="rc-eyebrow">
                Celebration Summary
              </span>
              <h2
                id="event-details-heading"
                className="text-2xl font-bold text-rion-charcoal sm:text-3xl"
              >
                Event Details
              </h2>
            </div>
            <p className="max-w-md text-base text-rion-muted">
              These verified facts record the date, time, theme, and place of
              the completed birthday party.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rc-card-flat rc-card-flat-hover p-6">
              <div className="rc-detail-icon mb-4 grid size-11 place-items-center">
                <User className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-rion-muted">
                Celebrant Name
              </p>
              <h3 className="mt-1 text-lg font-bold text-rion-charcoal">
                {CELEBRANT_INFO.name}
              </h3>
              <p className="mt-2 text-sm text-rion-muted">
                Birth date: {CELEBRANT_INFO.birthDate}.
              </p>
            </article>

            <article className="rc-card-flat rc-card-flat-hover p-6">
              <div className="rc-detail-icon mb-4 grid size-11 place-items-center">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-rion-muted">
                Event Date
              </p>
              <h3 className="mt-1 text-lg font-bold text-rion-charcoal">
                {CELEBRANT_INFO.eventDate}
              </h3>
              <p className="mt-2 text-sm text-rion-muted">
                Guests gathered on Saturday to celebrate Rion at age seven.
              </p>
            </article>

            <article className="rc-card-flat rc-card-flat-hover p-6">
              <div className="rc-detail-icon mb-4 grid size-11 place-items-center">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-rion-muted">
                Event Time
              </p>
              <h3 className="mt-1 text-lg font-bold text-rion-charcoal">
                {CELEBRANT_INFO.time}
              </h3>
              <p className="mt-2 text-sm text-rion-muted">
                Five bright hours of games, food, and stage traditions.
              </p>
            </article>

            <article className="rc-card-flat rc-card-flat-hover p-6">
              <div className="rc-detail-icon mb-4 grid size-11 place-items-center">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-rion-muted">
                Birthday Theme
              </p>
              <h3 className="mt-1 text-lg font-bold text-rion-charcoal">
                {CELEBRANT_INFO.theme}
              </h3>
              <p className="mt-2 text-sm text-rion-muted">
                Decorations featured Straw Hat crew characters and bright arches.
              </p>
            </article>

            <article className="rc-card-flat rc-card-flat-hover p-6 sm:col-span-2">
              <div className="rc-detail-icon mb-4 grid size-11 place-items-center">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-rion-muted">
                Event Venue and Location
              </p>
              <h3 className="mt-1 text-lg font-bold text-rion-charcoal">
                {CELEBRANT_INFO.venue}
              </h3>
              <p className="mt-2 text-sm text-rion-muted">
                {CELEBRANT_INFO.location}
              </p>
            </article>
          </div>
        </section>
      </MotionReveal>

      {/* Picture Categories Preview (flat cards, no background shadow) */}
      <MotionReveal delay={0.1}>
        <section aria-labelledby="categories-heading" className="rc-section space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="rc-eyebrow">
                {counts.all} Pictures Posted
              </span>
              <h2
                id="categories-heading"
                className="text-2xl font-bold text-rion-charcoal sm:text-3xl"
              >
                Picture Categories
              </h2>
            </div>

            <Link
              href="/picture"
              className="rc-btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold sm:text-sm"
            >
              <span>Open Picture Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PHOTO_CATEGORIES.map((category) => {
              const meta = CATEGORY_METADATA[category];
              const sample = categoryHighlights[category];
              const count = counts[category];

              return (
                <article
                  key={category}
                  className="rc-card-flat rc-card-flat-hover group flex flex-col p-4"
                >
                  {sample ? (
                    <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-rion-sand bg-rion-ivory">
                      <Image
                        src={sample.src}
                        alt={sample.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 440px"
                        className="rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between gap-4 px-1">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-rion-charcoal">
                          {meta.label}
                        </h3>
                        <span className="border border-rion-crimson bg-rion-crimson px-2.5 py-1 text-xs font-bold text-white">
                          {count}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-rion-muted">
                        {meta.description}
                      </p>
                    </div>

                    <Link
                      href={`/picture?category=${category}`}
                      className="rc-btn-secondary inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold"
                    >
                      <span>View {meta.label} Pictures</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </MotionReveal>

      {/* Biography Callout (flat card, no background shadow) */}
      <MotionReveal delay={0.12}>
        <section className="rc-card-flat p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block border border-rion-crimson bg-rion-crimson px-3.5 py-1.5 text-xs font-bold text-white">
                Celebrant Story
              </span>
              <h2 className="text-2xl font-bold text-rion-charcoal">
                Read the Biography of {CELEBRANT_INFO.name}
              </h2>
              <p className="text-sm leading-relaxed text-rion-muted sm:text-base">
                The About page shares warm words for Rion Ibay Hug along with
                portraits from his 7th birthday celebration.
              </p>
            </div>

            <Link
              href="/about"
              className="rc-btn-primary inline-flex shrink-0 items-center gap-2 px-6 py-3 text-sm font-bold"
            >
              <span>Open About Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
