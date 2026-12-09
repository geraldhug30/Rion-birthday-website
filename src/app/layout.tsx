import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import { CELEBRANT_INFO } from "@/data/event";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto-mono",
  display: "swap",
});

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
    <html
      lang="en"
      data-theme="rion-crimson"
      className={`${roboto.variable} ${robotoMono.variable} scroll-smooth`}
    >
      <body className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1E1F24] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#B21D2E] focus:px-4 focus:py-2 focus:font-highlight focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main
          id="main-content"
          className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8"
        >
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
