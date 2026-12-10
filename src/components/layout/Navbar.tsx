"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Anchor, Menu, X } from "lucide-react";
import { CELEBRANT_INFO, NAV_LINKS } from "@/data/event";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-rion-gold/35 bg-rion-charcoal">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8"
      >
        <div>
          <Link
            href="/"
            className="flex items-center gap-3 py-1 transition-opacity duration-200 hover:opacity-85"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rion-gold/50 bg-rion-crimson text-rion-gold">
              <Anchor className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="flex flex-col">
              <span className="text-base font-bold tracking-tight text-rion-ivory sm:text-lg">
                {CELEBRANT_INFO.siteTitle}
              </span>
              <span className="text-[11px] font-medium text-rion-sand">
                {CELEBRANT_INFO.eventDate}
              </span>
            </span>
          </Link>
        </div>

        <div className="hidden gap-2.5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className="rc-nav-link inline-flex h-10 items-center px-5 text-sm font-bold"
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile menu toggle button */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="rc-btn-icon"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div className="w-full rounded-none border-t border-rion-sand/30 bg-rion-charcoal p-4 shadow-none md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-2.5">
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
                    aria-current={isActive ? "page" : undefined}
                    className="rc-nav-link block px-5 py-3 text-left text-sm font-bold"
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
