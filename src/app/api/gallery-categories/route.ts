import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import type {
  CategoryPhotoItem,
  GalleryCategoriesData,
  GalleryCategoryKey,
} from "@/data/galleryCategories";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function getCategoryFolder(category: GalleryCategoryKey): string {
  if (category === "achievement") {
    return path.join(process.cwd(), "public", "awards");
  }
  return path.join(process.cwd(), "public", "gallery-photos", category);
}

async function readCategoryPhotos(
  category: GalleryCategoryKey
): Promise<CategoryPhotoItem[]> {
  const dir = getCategoryFolder(category);
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files = entries
      .filter(
        (entry) =>
          entry.isFile() &&
          ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      )
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );

    return Promise.all(
      files.map(async (filename) => {
        const stat = await fs.stat(path.join(dir, filename));
        const version = Math.floor(stat.mtimeMs);
        return {
          id: `${category}-${filename}`,
          filename,
          src: `/api/gallery-categories/file/${category}/${encodeURIComponent(
            filename
          )}?v=${version}`,
        };
      })
    );
  } catch {
    return [];
  }
}

export async function GET() {
  const [activity, happyClients, achievement] = await Promise.all([
    readCategoryPhotos("activity"),
    readCategoryPhotos("happy-clients"),
    readCategoryPhotos("achievement"),
  ]);

  const payload: GalleryCategoriesData = {
    activity,
    "happy-clients": happyClients,
    achievement,
  };

  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    },
  });
}
