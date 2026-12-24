import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface CareerJob {
  id: string;
  title: string;
  location: string;
  employmentType: string;
  experience: string;
  description?: string;
}

const JOBS_FILE_PATH = path.join(
  process.cwd(),
  "public",
  "data",
  "career-jobs.json"
);

async function readJobs(): Promise<CareerJob[]> {
  try {
    const raw = await readFile(JOBS_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as { jobs?: CareerJob[] };
    return Array.isArray(parsed.jobs) ? parsed.jobs : [];
  } catch {
    return [];
  }
}

async function writeJobs(jobs: CareerJob[]): Promise<void> {
  await writeFile(
    JOBS_FILE_PATH,
    `${JSON.stringify({ jobs }, null, 2)}\n`,
    "utf8"
  );
}

function isAuthorizedAdmin(request: Request): boolean {
  const configuredKey = process.env.CAREER_ADMIN_KEY?.trim();
  const providedKey = request.headers.get("x-admin-key")?.trim();
  if (configuredKey) {
    return providedKey === configuredKey;
  }

  // Without CAREER_ADMIN_KEY, allow local machine edits only (block remote unauthenticated writes)
  const host = request.headers.get("host") || "";
  return host.startsWith("localhost:") || host.startsWith("127.0.0.1:");
}

function slugifyId(title: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "opening"}-${Date.now().toString(36)}`;
}

export async function GET() {
  const jobs = await readJobs();
  return NextResponse.json({ jobs });
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authorization required. Set CAREER_ADMIN_KEY in environment variables to manage vacancies remotely.",
      },
      { status: 403 }
    );
  }

  const body = (await request.json().catch(() => null)) as Partial<CareerJob> | null;
  if (
    !body ||
    !body.title?.trim() ||
    !body.location?.trim() ||
    !body.employmentType?.trim() ||
    !body.experience?.trim()
  ) {
    return NextResponse.json(
      { ok: false, error: "Title, location, employment type, and experience are required." },
      { status: 400 }
    );
  }

  const jobs = await readJobs();
  const newJob: CareerJob = {
    id: slugifyId(body.title),
    title: body.title.trim(),
    location: body.location.trim(),
    employmentType: body.employmentType.trim(),
    experience: body.experience.trim(),
    description: body.description?.trim() || undefined,
  };

  jobs.push(newJob);
  await writeJobs(jobs);
  return NextResponse.json({ ok: true, job: newJob, jobs });
}

export async function PUT(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authorization required. Set CAREER_ADMIN_KEY in environment variables to manage vacancies remotely.",
      },
      { status: 403 }
    );
  }

  const body = (await request.json().catch(() => null)) as Partial<CareerJob> | null;
  if (
    !body?.id ||
    !body.title?.trim() ||
    !body.location?.trim() ||
    !body.employmentType?.trim() ||
    !body.experience?.trim()
  ) {
    return NextResponse.json(
      { ok: false, error: "Valid job id, title, location, employment type, and experience are required." },
      { status: 400 }
    );
  }

  const jobs = await readJobs();
  const idx = jobs.findIndex((j) => j.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Vacancy not found." }, { status: 404 });
  }

  jobs[idx] = {
    id: body.id,
    title: body.title.trim(),
    location: body.location.trim(),
    employmentType: body.employmentType.trim(),
    experience: body.experience.trim(),
    description: body.description?.trim() || undefined,
  };

  await writeJobs(jobs);
  return NextResponse.json({ ok: true, job: jobs[idx], jobs });
}

export async function DELETE(request: Request) {
  if (!isAuthorizedAdmin(request)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authorization required. Set CAREER_ADMIN_KEY in environment variables to manage vacancies remotely.",
      },
      { status: 403 }
    );
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id")?.trim();
  if (!id) {
    return NextResponse.json({ ok: false, error: "Job id is required." }, { status: 400 });
  }

  const jobs = await readJobs();
  const filtered = jobs.filter((j) => j.id !== id);
  if (filtered.length === jobs.length) {
    return NextResponse.json({ ok: false, error: "Vacancy not found." }, { status: 404 });
  }

  await writeJobs(filtered);
  return NextResponse.json({ ok: true, jobs: filtered });
}
