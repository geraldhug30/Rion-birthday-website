"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Anchor, Menu, X } from "lucide-react";
import { CELEBRANT_INFO, NAV_LINKS } from "@/data/event";

/**
 * Full-width sticky header navigation bar matching Rion's black-and-red birthday suit.
 * Uses crisp square header edges (no border-radius) and zero background shadow
 * while keeping navigation links as modern rounded pill buttons.
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full rounded-none border-b-2 border-[#B21D2E] bg-[#1E1F24] shadow-none">
      <nav
        aria-label="Primary navigation"
        className="navbar mx-auto max-w-[1440px] rounded-none px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="navbar-start">
          <Link
            href="/"
            className="flex items-center gap-3 py-1 transition-opacity duration-200 hover:opacity-85"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B21D2E] bg-[#B21D2E] text-white">
              <Anchor className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="font-highlight text-base font-bold tracking-tight text-[#FAF6F0] sm:text-lg">
                {CELEBRANT_INFO.siteTitle}
              </span>
              <span className="font-highlight text-[11px] font-medium text-[#D8CBB8]">
                {CELEBRANT_INFO.eventDate}
              </span>
            </span>
          </Link>
        </div>

        {/* Desktop links styled as modern rounded buttons */}
        <div className="navbar-end hidden gap-2.5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`btn btn-sm h-10 rounded-full px-5 font-highlight text-sm font-semibold shadow-none transition-all duration-200 ${
                  isActive
                    ? "border-[#B21D2E] bg-[#B21D2E] text-white hover:border-[#FAF6F0] hover:bg-[#B21D2E]"
                    : "border-[#D8CBB8] bg-[#FAF6F0] text-[#1E1F24] hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu toggle button */}
        <div className="navbar-end md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="btn btn-circle border border-[#D8CBB8] bg-[#FAF6F0] text-[#1E1F24] shadow-none hover:border-[#B21D2E] hover:bg-[#B21D2E] hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer panel without border radius or shadow */}
      {mobileOpen ? (
        <div className="w-full rounded-none border-t border-[#D8CBB8]/30 bg-[#1E1F24] p-4 shadow-none md:hidden">
          <ul className="mx-auto flex max-w-[1440px] flex-col gap-2.5">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-full border px-5 py-3 text-center font-highlight text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#B21D2E] bg-[#B21D2E] text-white"
                        : "border-[#D8CBB8] bg-[#FAF6F0] text-[#1E1F24] hover:bg-[#B21D2E] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
