import Link from "next/link";
import { Calendar, Clock, MapPin, Sparkles } from "lucide-react";
import { CELEBRANT_INFO, NAV_LINKS } from "@/data/event";

/**
 * Full-width celebration footer summarizing the past birthday event details.
 * Strictly personal (non-company) and written in ASD-STE100.
 */
export function Footer() {
  return (
    <footer className="mt-16 w-full rounded-none border-t-2 border-[#B21D2E] bg-[#1E1F24] text-[#F1E8DC] shadow-none">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 border border-[#B21D2E] bg-[#B21D2E] px-3.5 py-1.5 font-highlight text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{CELEBRANT_INFO.eventAge}</span>
            </div>
            <h2 className="font-highlight text-xl font-bold text-[#FAF6F0]">
              {CELEBRANT_INFO.siteTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[#D8CBB8]">
              This website highlights the past 7th birthday event of{" "}
              {CELEBRANT_INFO.name}.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-highlight text-sm font-bold uppercase tracking-wider text-[#FAF6F0]">
              Event Facts
            </h3>
            <ul className="space-y-2 text-sm text-[#D8CBB8]">
              <li className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#B21D2E]" aria-hidden="true" />
                <span>
                  <strong className="font-highlight font-semibold text-[#FAF6F0]">Date:</strong>{" "}
                  {CELEBRANT_INFO.eventDate}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B21D2E]" aria-hidden="true" />
                <span>
                  <strong className="font-highlight font-semibold text-[#FAF6F0]">Time:</strong>{" "}
                  {CELEBRANT_INFO.time}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B21D2E]" aria-hidden="true" />
                <span>
                  <strong className="font-highlight font-semibold text-[#FAF6F0]">Venue:</strong>{" "}
                  {CELEBRANT_INFO.venue}, {CELEBRANT_INFO.location}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-highlight text-sm font-bold uppercase tracking-wider text-[#FAF6F0]">
              Pages
            </h3>
            <div className="flex flex-wrap gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rc-btn-secondary inline-flex items-center px-4 py-2 text-xs font-semibold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="pt-2 font-highlight text-xs text-[#D8CBB8]">
              Theme: {CELEBRANT_INFO.theme}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-[#D8CBB8]/25 pt-5 text-center font-highlight text-xs text-[#D8CBB8]">
          {CELEBRANT_INFO.name} | Born {CELEBRANT_INFO.birthDate} | Event{" "}
          {CELEBRANT_INFO.eventDate}
        </div>
      </div>
    </footer>
  );
}
