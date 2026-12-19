import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { StudentGallerySection } from "@/components/sections/StudentGallerySection";

export const metadata: Metadata = {
  title: "Achievements & Student Milestones",
  description:
    "Explore student loan milestones, Surat & Ahmedabad branch coverage, and company recognitions at Perfect Edulink Pvt. Ltd.",
};

export default function AchievementsPage() {
  return (
    <div className="pt-26 sm:pt-28">
      <section className="bg-navy-dark text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Milestones &amp; Recognition
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Student Journeys &amp;{" "}
              <span className="text-gold-light">Company Achievements</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Celebrating student education loan milestones alongside editable
              placeholders for verified company awards and student counts.
            </p>
          </div>

          <Link
            href="/#apply-now"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-semibold text-navy-dark hover:bg-gold-light transition-colors shrink-0"
          >
            <span>Start Your Loan Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <AchievementsSection standalone />
      <StudentGallerySection />
    </div>
  );
}
