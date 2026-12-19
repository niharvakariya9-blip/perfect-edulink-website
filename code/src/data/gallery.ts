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
  "gallery-01.jpeg": { studentName: "Dhaval Vagagiya", destination: "Australia" },
  "gallery-02.jpeg": { studentName: "Jay Kanpariya", destination: "United Kingdom" },
  "gallery-03.jpeg": { studentName: "Raj Vaghasiya", destination: "United Kingdom" },
  "gallery-04.jpeg": { studentName: "Brijesh Barejiya", destination: "Australia" },
  "gallery-05.jpeg": { studentName: "Ruchit Khunt", destination: "United Kingdom" },
  "gallery-06.jpeg": { studentName: "Smeet Savaliya", destination: "United Kingdom" },
  "gallery-07.jpeg": { studentName: "Smit Hirpara", destination: "Finland" },
  "gallery-08.jpeg": { studentName: "Zeel Dudhadra", destination: "Slovakia" },
  "gallery-09.jpeg": { studentName: "Kishan Desai", destination: "Hungary" },
  "gallery-10.jpeg": { studentName: "Smit Sutariya", destination: "Dubai" },
  "gallery-11.jpeg": { studentName: "Parth Der", destination: "United Kingdom" },
  "gallery-12.jpeg": { studentName: "Balram Sutariya", destination: "Finland" },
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
    src: `/api/gallery/file/${encodeURIComponent(filename)}${cacheBuster}`,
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
    src: `/gallery/${filename}`,
    studentName: KNOWN_GALLERY_META[filename].studentName,
    destination: KNOWN_GALLERY_META[filename].destination,
    alt: `Perfect Edulink Pvt. Ltd. Education Loan milestone poster — ${KNOWN_GALLERY_META[filename].studentName} (${KNOWN_GALLERY_META[filename].destination})`,
  })
);
