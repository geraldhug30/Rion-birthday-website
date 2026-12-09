/**
 * Allowed photo folder categories inside `public/photos`.
 * Keeping this as a strict union prevents arbitrary directory traversal.
 */
export const PHOTO_CATEGORIES = [
  "rion",
  "venue",
  "party",
  "traditions",
  "guests",
] as const;

export type PhotoCategory = (typeof PHOTO_CATEGORIES)[number];

export type PhotoFilter = "all" | PhotoCategory;

export interface PhotoItem {
  id: string;
  filename: string;
  category: PhotoCategory;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface PhotoManifest {
  generatedAt: string;
  total: number;
  counts: Record<PhotoFilter, number>;
  photos: PhotoItem[];
}

export interface PaginatedPhotosResponse {
  category: PhotoFilter;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  counts: Record<PhotoFilter, number>;
  items: PhotoItem[];
}
