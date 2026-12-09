import manifestData from "@/data/photos.json";
import { sanitizePhotoFilter, sanitizePositiveInt } from "@/lib/security";
import type {
  PaginatedPhotosResponse,
  PhotoCategory,
  PhotoFilter,
  PhotoItem,
  PhotoManifest,
} from "@/types/gallery";

const manifest = manifestData as PhotoManifest;

/**
 * Returns the full validated photo counts per category.
 */
export function getPhotoCounts(): Record<PhotoFilter, number> {
  return manifest.counts;
}

/**
 * Returns all photos or photos filtered by a validated category.
 */
export function getPhotosByCategory(rawCategory?: string | null): PhotoItem[] {
  const category = sanitizePhotoFilter(rawCategory);
  if (category === "all") {
    return manifest.photos;
  }

  return manifest.photos.filter((photo) => photo.category === category);
}

/**
 * Returns one representative cover photo for each requested category.
 */
export function getCategoryHighlights(): Record<PhotoCategory, PhotoItem | undefined> {
  return {
    rion: manifest.photos.find((photo) => photo.category === "rion"),
    venue: manifest.photos.find((photo) => photo.category === "venue"),
    party: manifest.photos.find((photo) => photo.category === "party"),
    traditions: manifest.photos.find((photo) => photo.category === "traditions"),
    guests: manifest.photos.find((photo) => photo.category === "guests"),
  };
}

/**
 * Queries paginated gallery photos using sanitized category and page bounds.
 */
export function queryPaginatedPhotos(params: {
  category?: string | null;
  page?: string | null;
  limit?: string | null;
}): PaginatedPhotosResponse {
  const category = sanitizePhotoFilter(params.category);
  const limit = sanitizePositiveInt(params.limit, 24, 1, 250);
  const filtered = getPhotosByCategory(category);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = sanitizePositiveInt(params.page, 1, 1, totalPages);

  const startIndex = (page - 1) * limit;
  const items = filtered.slice(startIndex, startIndex + limit);

  return {
    category,
    page,
    limit,
    total,
    totalPages,
    counts: manifest.counts,
    items,
  };
}
