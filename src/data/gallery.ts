import { withBasePath } from "@/lib/basePath";

export interface GalleryPhoto {
  id: string;
  filename: string;
  src: string;
  studentName: string;
  destination: string;
  alt: string;
  updatedAt?: number;
}

const KNOWN_GALLERY_META: Record<
  string,
  { studentName: string; destination: string }
> = {
  "gallery-04.jpeg": { studentName: "Brijesh Barejiya", destination: "Australia" },
  "gallery-05.jpeg": { studentName: "Ruchit Khunt", destination: "United Kingdom" },
  "gallery-06.jpeg": { studentName: "Smeet Savaliya", destination: "United Kingdom" },
  "gallery-07.jpeg": { studentName: "Smit Hirpara", destination: "Finland" },
  "gallery-08.jpeg": { studentName: "Zeel Dudhadra", destination: "Slovakia" },
  "gallery-09.jpeg": { studentName: "Kishan Desai", destination: "Hungary" },
  "gallery-10.jpeg": { studentName: "Smit Sutariya", destination: "Dubai" },
  "gallery-11.jpeg": { studentName: "Parth Der", destination: "United Kingdom" },
  "WhatsApp Image 2026-12-18 at 1.14.41 PM.jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2026-12-18 at 1.14.41 PM (2).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2026-12-18 at 1.14.41 PM (3).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2026-12-18 at 1.14.41 PM (4).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2026-12-18 at 1.14.41 PM (5).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-03 at 1.44.11 PM.jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-03 at 1.44.12 PM.jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-03 at 1.44.12 PM (1).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-08 at 11.14.46 AM.jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-08 at 11.14.46 AM (1).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
  "WhatsApp Image 2023-08-08 at 11.14.46 AM (2).jpeg": {
    studentName: "Education Loan Milestone",
    destination: "Global Study",
  },
};

export function createGalleryPhotoEntry(
  filename: string,
  updatedAt?: number
): GalleryPhoto {
  const known = KNOWN_GALLERY_META[filename];
  const baseLabel = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase());

  const studentName = known?.studentName ?? baseLabel;
  const destination = known?.destination ?? "Education Loan Milestone";
  const cacheBuster = updatedAt ? `?v=${Math.floor(updatedAt)}` : "";

  return {
    id: filename,
    filename,
    src: withBasePath(
      `/api/gallery/file/${encodeURIComponent(filename)}${cacheBuster}`
    ),
    studentName,
    destination,
    alt: `Perfect Edulink Pvt. Ltd. — ${studentName} (${destination})`,
    updatedAt,
  };
}

export const GALLERY_PHOTOS: GalleryPhoto[] = Object.keys(KNOWN_GALLERY_META).map(
  (filename) => ({
    id: filename,
    filename,
    src: withBasePath(`/gallery/${encodeURIComponent(filename)}`),
    studentName: KNOWN_GALLERY_META[filename].studentName,
    destination: KNOWN_GALLERY_META[filename].destination,
    alt: `Perfect Edulink Pvt. Ltd. Education Loan milestone poster — ${KNOWN_GALLERY_META[filename].studentName} (${KNOWN_GALLERY_META[filename].destination})`,
  })
);
