import Link from "next/link";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import { CELEBRANT_INFO, NAV_LINKS } from "@/data/event";

/**
 * Full-width celebration footer summarizing the past birthday event details.
 * Strictly personal (non-company) and written in ASD-STE100.
 */
export function Footer() {
  return (
    <footer className="mt-16 w-full border-t border-rion-gold/35 bg-rion-charcoal text-rion-linen shadow-none">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="rc-eyebrow text-rion-gold">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CELEBRANT_INFO.eventAge}</span>
            </div>
            <h2 className="text-xl font-bold text-rion-ivory">
              {CELEBRANT_INFO.siteTitle}
            </h2>
            <p className="text-sm leading-relaxed text-rion-sand">
              This website highlights the past 7th birthday event of{" "}
              {CELEBRANT_INFO.name}.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-rion-ivory">
              Event Facts
            </h3>
            <ul className="space-y-2 text-sm text-rion-sand">
              <li className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-rion-gold" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-rion-ivory">Date:</strong>{" "}
                  {CELEBRANT_INFO.eventDate}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-rion-gold" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-rion-ivory">Time:</strong>{" "}
                  {CELEBRANT_INFO.time}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rion-gold" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-rion-ivory">Venue:</strong>{" "}
                  {CELEBRANT_INFO.venue}, {CELEBRANT_INFO.location}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-rion-ivory">
              Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rc-btn-secondary inline-flex items-center px-4 py-2 text-xs font-bold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="pt-2 text-xs text-rion-sand">
              Theme: {CELEBRANT_INFO.theme}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-rion-sand/25 pt-5 text-left text-xs text-rion-sand">
          {CELEBRANT_INFO.name} | Born {CELEBRANT_INFO.birthDate} | Event{" "}
          {CELEBRANT_INFO.eventDate}
        </div>
      </div>
    </footer>
  );
}
