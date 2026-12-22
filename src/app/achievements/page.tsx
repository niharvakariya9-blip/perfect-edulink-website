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
    <div className="pt-26 sm:pt-28 bg-transparent">
      <section className="bg-transparent text-navy-primary py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
                Milestones &amp; Recognition
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-primary">
                Student Journeys &amp;{" "}
                <span className="text-[#9E7424]">Company Achievements</span>
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                Celebrating student education loan milestones alongside editable
                placeholders for verified company awards and student counts.
              </p>
            </div>

            <Link
              href="/#apply-now"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark backdrop-blur-md border border-gold/45 px-6 py-3.5 text-sm font-semibold text-white transition-colors shrink-0 shadow-sm"
            >
              <span>Start Your Loan Enquiry</span>
              <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <AchievementsSection standalone />
      <StudentGallerySection />
    </div>
  );
}
