import type { Metadata } from "next";
import { CareerClientSection } from "@/components/sections/CareerClientSection";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Build your career with Perfect EduLink Pvt. Ltd. Explore open positions and apply online with your PDF resume.",
};

export default function CareerPage() {
  return <CareerClientSection />;
}
