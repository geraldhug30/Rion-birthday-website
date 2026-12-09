import { NextRequest, NextResponse } from "next/server";
import { queryPaginatedPhotos } from "@/lib/photos";

/**
 * GET /api/photos
 * Serves validated, paginated birthday picture metadata from the curated manifest.
 * Query params (`category`, `page`, `limit`) are strictly sanitized before lookup.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  try {
    const searchParams = request.nextUrl.searchParams;
    const result = queryPaginatedPhotos({
      category: searchParams.get("category"),
      page: searchParams.get("page"),
      limit: searchParams.get("limit"),
    });

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    // Return generic error without exposing internal paths or stack traces.
    return NextResponse.json(
      { error: "Unable to load pictures at this time." },
      { status: 500 }
    );
  }
}
