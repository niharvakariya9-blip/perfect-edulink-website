import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  ACHIEVEMENT_STATS,
  COMPANY_AWARDS,
  type AchievementStat,
  type CompanyAward,
} from "@/data/achievements";

export const dynamic = "force-dynamic";

const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

interface AchievementsJsonFile {
  studentsAssistedCount?: string;
  studentsAssistedLabel?: string;
  studentsAssistedNote?: string;
  awards?: Array<{
    id?: string;
    title?: string;
    issuer?: string;
    year?: string;
    description?: string;
    image?: string;
  }>;
}

async function getLiveGalleryCount(): Promise<number> {
  try {
    const galleryDir = path.join(process.cwd(), "public", "gallery");
    const entries = await fs.readdir(galleryDir, { withFileTypes: true });
    return entries.filter(
      (e) =>
        e.isFile() &&
        ALLOWED_IMAGE_EXT.has(path.extname(e.name).toLowerCase())
    ).length;
  } catch {
    return 9;
  }
}

export async function GET() {
  const dataFile = path.join(
    process.cwd(),
    "achievements-data",
    "achievements.json"
  );

  let parsed: AchievementsJsonFile | null = null;
  try {
    const raw = await fs.readFile(dataFile, "utf-8");
    parsed = JSON.parse(raw) as AchievementsJsonFile;
  } catch {
    parsed = null;
  }

  const galleryCount = await getLiveGalleryCount();

  const stats: AchievementStat[] = ACHIEVEMENT_STATS.map((stat) => {
    if (stat.id === "students-assisted" && parsed) {
      const value =
        typeof parsed.studentsAssistedCount === "string" &&
        parsed.studentsAssistedCount.trim()
          ? parsed.studentsAssistedCount.trim()
          : stat.value;
      const label =
        typeof parsed.studentsAssistedLabel === "string" &&
        parsed.studentsAssistedLabel.trim()
          ? parsed.studentsAssistedLabel.trim()
          : stat.label;
      const note =
        typeof parsed.studentsAssistedNote === "string" &&
        parsed.studentsAssistedNote.trim()
          ? parsed.studentsAssistedNote.trim()
          : stat.note;

      return {
        ...stat,
        value,
        label,
        note,
        isPlaceholder:
          value.includes("Update") || value.toLowerCase().includes("placeholder"),
      };
    }

    if (stat.id === "featured-gallery") {
      return {
        ...stat,
        value: String(galleryCount),
        note: "Live count synced from your gallery photos folder",
      };
    }

    return stat;
  });

  const awards: CompanyAward[] =
    parsed && Array.isArray(parsed.awards) && parsed.awards.length > 0
      ? parsed.awards.map((item, idx) => ({
          id:
            typeof item.id === "string" && item.id.trim()
              ? item.id.trim()
              : `award-${idx + 1}`,
          title:
            typeof item.title === "string" && item.title.trim()
              ? item.title.trim()
              : `Award ${idx + 1}`,
          issuer:
            typeof item.issuer === "string" && item.issuer.trim()
              ? item.issuer.trim()
              : "",
          year:
            typeof item.year === "string" && item.year.trim()
              ? item.year.trim()
              : "",
          description:
            typeof item.description === "string" && item.description.trim()
              ? item.description.trim()
              : "",
          image:
            typeof item.image === "string" && item.image.trim()
              ? item.image.trim()
              : COMPANY_AWARDS[idx]?.image,
          isPlaceholder: false,
        }))
      : COMPANY_AWARDS;

  return NextResponse.json(
    { stats, awards },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      },
    }
  );
}
