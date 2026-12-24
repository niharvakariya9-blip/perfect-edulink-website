import type { Metadata } from "next";
import { GalleryPageClient } from "@/components/sections/GalleryPageClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore Achievement, Activity, and Happy Clients photos at Perfect Edulink Pvt. Ltd.",
};

export default function GalleryPage() {
  return <GalleryPageClient />;
}
