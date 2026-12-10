import type { Metadata } from "next";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import "@fontsource/lato/latin-900.css";
import { CELEBRANT_INFO } from "@/data/event";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${CELEBRANT_INFO.siteTitle} | ${CELEBRANT_INFO.name}`,
    template: `%s | ${CELEBRANT_INFO.siteTitle}`,
  },
  description: `Highlights and pictures from the 7th birthday celebration of ${CELEBRANT_INFO.name} on ${CELEBRANT_INFO.eventDate} at ${CELEBRANT_INFO.venue}.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <body className="flex min-h-screen flex-col bg-rion-ivory text-rion-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-rion-crimson focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main
          id="main-content"
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
