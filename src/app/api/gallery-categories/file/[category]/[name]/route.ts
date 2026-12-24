import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

function resolveFolder(category: string): string | null {
  if (category === "activity" || category === "happy-clients") {
    return path.join(process.cwd(), "public", "gallery-photos", category);
  }
  if (category === "achievement") {
    return path.join(process.cwd(), "public", "awards");
  }
  return null;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ category: string; name: string }> }
) {
  const { category, name } = await context.params;
  const folder = resolveFolder(category);
  if (!folder) {
    return NextResponse.json({ error: "Invalid category" }, { status: 400 });
  }

  const safeName = path.basename(decodeURIComponent(name));
  const ext = path.extname(safeName).toLowerCase();
  const contentType = MIME_BY_EXT[ext];
  if (!contentType) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 400 });
  }

  const fullPath = path.join(folder, safeName);
  try {
    const fileBuffer = await fs.readFile(fullPath);
    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }
}
