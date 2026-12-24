import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface GoogleReviewEntry {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  publishTime?: string;
}

interface GoogleReviewsPayload {
  source: "google_places_api" | "local_json";
  configured: boolean;
  businessName: string;
  googleMapsUrl: string;
  rating: number | null;
  userRatingCount: number | null;
  reviews: GoogleReviewEntry[];
}

interface PlacesV1Review {
  name?: string;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    photoUri?: string;
  };
}

interface PlacesV1Response {
  displayName?: { text?: string };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesV1Review[];
}

const DEFAULT_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Perfect+EduLink+Pvt+Ltd+Millennium+Business+Hub-1+Varachha+Main+Rd+Surat+395013";

async function readLocalGoogleReviewsFile(): Promise<GoogleReviewsPayload> {
  try {
    const filePath = path.join(
      process.cwd(),
      "public",
      "data",
      "google-reviews.json"
    );
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<GoogleReviewsPayload>;
    return {
      source: "local_json",
      configured: Array.isArray(parsed.reviews) && parsed.reviews.length > 0,
      businessName: parsed.businessName || "Perfect EduLink Pvt. Ltd.",
      googleMapsUrl: parsed.googleMapsUrl || DEFAULT_MAPS_URL,
      rating: typeof parsed.rating === "number" ? parsed.rating : null,
      userRatingCount:
        typeof parsed.userRatingCount === "number"
          ? parsed.userRatingCount
          : null,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
    };
  } catch {
    return {
      source: "local_json",
      configured: false,
      businessName: "Perfect EduLink Pvt. Ltd.",
      googleMapsUrl: DEFAULT_MAPS_URL,
      rating: null,
      userRatingCount: null,
      reviews: [],
    };
  }
}

async function resolvePlaceIdFromSearch(apiKey: string): Promise<string | null> {
  try {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "places.id,places.displayName",
      },
      body: JSON.stringify({
        textQuery:
          "Perfect EduLink Pvt Ltd Millennium Business Hub-1 Varachha Main Rd Surat",
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      places?: Array<{ id?: string }>;
    };
    return data.places?.[0]?.id || null;
  } catch {
    return null;
  }
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  let placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (apiKey) {
    if (!placeId) {
      placeId = (await resolvePlaceIdFromSearch(apiKey)) ?? undefined;
    }

    if (placeId) {
      try {
        const res = await fetch(
          `https://places.googleapis.com/v1/places/${encodeURIComponent(
            placeId
          )}`,
          {
            headers: {
              "X-Goog-Api-Key": apiKey,
              "X-Goog-FieldMask":
                "displayName,rating,userRatingCount,reviews,googleMapsUri",
            },
            cache: "no-store",
          }
        );

        if (res.ok) {
          const data = (await res.json()) as PlacesV1Response;
          const reviews: GoogleReviewEntry[] = (data.reviews ?? [])
            .map((r, index) => ({
              id: r.name || `google-review-${index + 1}`,
              authorName: r.authorAttribution?.displayName || "Google Reviewer",
              authorPhotoUrl: r.authorAttribution?.photoUri,
              rating: typeof r.rating === "number" ? r.rating : 5,
              relativeTimeDescription:
                r.relativePublishTimeDescription || "Verified Google Review",
              text: r.text?.text || r.originalText?.text || "",
              publishTime: r.publishTime,
            }))
            .filter((r) => r.text.trim().length > 0);

          return NextResponse.json({
            source: "google_places_api",
            configured: true,
            businessName:
              data.displayName?.text || "Perfect EduLink Pvt. Ltd.",
            googleMapsUrl: data.googleMapsUri || DEFAULT_MAPS_URL,
            rating: typeof data.rating === "number" ? data.rating : null,
            userRatingCount:
              typeof data.userRatingCount === "number"
                ? data.userRatingCount
                : null,
            reviews,
          } satisfies GoogleReviewsPayload);
        }
      } catch {
        // Fall through to local_json fallback below
      }
    }
  }

  const localData = await readLocalGoogleReviewsFile();
  return NextResponse.json(localData);
}
