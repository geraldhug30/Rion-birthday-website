import path from "node:path";
import {
  PHOTO_CATEGORIES,
  type PhotoCategory,
  type PhotoFilter,
} from "@/types/gallery";

const ALLOWED_CATEGORY_SET = new Set<string>(PHOTO_CATEGORIES);
const SAFE_FILENAME_PATTERN = /^[A-Za-z0-9._-]+$/;

/**
 * Validates and normalizes the requested gallery filter parameter.
 * Defaults safely to "all" if an untrusted or unknown value is supplied.
 */
export function sanitizePhotoFilter(rawCategory: string | null | undefined): PhotoFilter {
  if (!rawCategory) {
    return "all";
  }

  const normalized = rawCategory.trim().toLowerCase();
  if (normalized === "all") {
    return "all";
  }

  if (ALLOWED_CATEGORY_SET.has(normalized)) {
    return normalized as PhotoCategory;
  }

  return "all";
}

/**
 * Parses and bounds integer pagination parameters to prevent excessive
 * memory allocation or abuse via oversized page limits.
 */
export function sanitizePositiveInt(
  rawValue: string | null | undefined,
  fallback: number,
  min: number,
  max: number
): number {
  if (!rawValue) {
    return fallback;
  }

  const parsed = Number.parseInt(rawValue.trim(), 10);
  if (!Number.isFinite(parsed) || Number.isNaN(parsed)) {
    return fallback;
  }

  return Math.min(Math.max(parsed, min), max);
}

/**
 * Resolves a local photo path strictly inside `public/photos/<category>/<filename>`.
 * Rejects path traversal attempts, encoded slashes, and non-JPG extensions.
 */
export function resolveSafePhotoPath(
  category: string,
  filename: string
): string | null {
  if (!ALLOWED_CATEGORY_SET.has(category)) {
    return null;
  }

  if (!SAFE_FILENAME_PATTERN.test(filename) || filename.includes("..")) {
    return null;
  }

  const ext = path.extname(filename).toLowerCase();
  if (ext !== ".jpg" && ext !== ".jpeg") {
    return null;
  }

  const photosRoot = path.resolve(process.cwd(), "public", "photos");
  const candidate = path.resolve(photosRoot, category, filename);

  // Ensure the resolved absolute path remains strictly beneath `photosRoot`.
  if (!candidate.startsWith(`${photosRoot}${path.sep}`)) {
    return null;
  }

  return candidate;
}
