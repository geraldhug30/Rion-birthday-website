# Rion's Birthday

A Next.js + TypeScript website highlighting the 7th birthday event of **Rion Ibay Hug** on **October 3, 2026** at **Cubo Angelo Resort** in Porac, Pampanga.

## Event Details

- **Celebrant:** Rion Ibay Hug
- **Birth Date:** September 30, 2019
- **Event Date:** October 3, 2026 (4:00 PM - 9:00 PM)
- **Theme:** One Piece Anime
- **Venue:** Cubo Angelo Resort, Purok 4, Barangay Daisy Street Purok IV St, Porac, 2008, Pampanga.

## Tech Stack & Design

- **Framework:** Next.js (App Router) with TypeScript
- **Styling:** Tailwind CSS v4 + daisyUI (`rion-crimson` photo-matched theme using `#FAF6F0`, `#F1E8DC`, `#D8CBB8`, `#B21D2E`, `#1E1F24`)
- **Typography:** `Roboto Mono` for highlighted headings/labels and `Roboto` for simple body text
- **Motion:** Framer Motion + Tailwind CSS transitions (`scroll-smooth`)
- **Language Standard:** All UI copy follows ASD-STE100 (Simplified Technical English)
- **Security:** Strict HTTP security headers in `next.config.ts`, input sanitization and path traversal guards in `src/lib/security.ts`, and validated `/api/photos` pagination

## Project Structure

```text
public/photos/          # Categorized event pictures (rion, venue, party, traditions, guests)
scripts/                # Photo manifest generator & zip packaging script
src/app/                # Pages (/, /picture, /about) & /api/photos route
src/components/         # Layout, carousel, gallery, lightbox, and motion components
src/data/               # Event metadata and generated photos.json manifest
src/lib/                # Security validation and gallery query helpers
src/types/              # TypeScript interfaces for gallery data
```

## Common Commands

```bash
npm run dev             # Start local development server
npm run lint            # Run ESLint across the codebase
npm run typecheck       # Run TypeScript compiler check
npm run build           # Build production bundle
npm run photos:manifest # Regenerate src/data/photos.json from public/photos
npm run package:zip     # Package codebase + public photos into rions-birthday-website.zip
```

## Packaging Into a .zip Archive

Run the included script via npm:

```powershell
npm run package:zip
```

Or run the PowerShell script directly (pass `-CodeOnly` to exclude `public/photos` if you want a smaller code-only archive):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/package-zip.ps1
```
