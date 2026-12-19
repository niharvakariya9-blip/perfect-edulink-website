import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { createGalleryPhotoEntry, type GalleryPhoto } from "@/data/gallery";

export const dynamic = "force-dynamic";

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

export async function GET() {
  const galleryDir = path.join(process.cwd(), "public", "gallery");

  try {
    const entries = await fs.readdir(galleryDir, { withFileTypes: true });
    const imageFiles = entries
      .filter(
        (entry) =>
          entry.isFile() &&
          ALLOWED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())
      )
      .map((entry) => entry.name)
      .sort((a, b) =>
        a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
      );

    const photos: GalleryPhoto[] = await Promise.all(
      imageFiles.map(async (filename) => {
        const stat = await fs.stat(path.join(galleryDir, filename));
        return createGalleryPhotoEntry(filename, stat.mtimeMs);
      })
    );

    return NextResponse.json(
      { photos },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch {
    return NextResponse.json(
      { photos: [] },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  }
}
