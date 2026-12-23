"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  ArrowRight,
  Building2,
  GraduationCap,
  Images,
  LayoutGrid,
  RefreshCw,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ACHIEVEMENT_STATS,
  COMPANY_AWARDS,
  type AchievementStat,
  type CompanyAward,
} from "@/data/achievements";
import { SectionHeading } from "@/components/SectionHeading";

function StatIcon({ id }: { id: string }) {
  const cls = "w-6 h-6 text-[#9E7424]";
  switch (id) {
    case "students-assisted":
      return <GraduationCap className={cls} aria-hidden="true" />;
    case "office-locations":
      return <Building2 className={cls} aria-hidden="true" />;
    case "loan-categories":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "featured-gallery":
      return <Images className={cls} aria-hidden="true" />;
    default:
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function AchievementsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [stats, setStats] = useState<AchievementStat[]>(ACHIEVEMENT_STATS);
  const [awards, setAwards] = useState<CompanyAward[]>(COMPANY_AWARDS);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedAward, setSelectedAward] = useState<CompanyAward | null>(null);

  const fetchAchievements = useCallback(async () => {
    const res = await fetch("/api/achievements", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      stats?: AchievementStat[];
      awards?: CompanyAward[];
    };
    return data;
  }, []);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      const data = await fetchAchievements();
      if (data?.stats) setStats(data.stats);
      if (data?.awards) setAwards(data.awards);
    } catch {
      // Keep fallback data if offline
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const syncAchievements = async () => {
      try {
        const data = await fetchAchievements();
        if (!cancelled && data) {
          if (data.stats) setStats(data.stats);
          if (data.awards) setAwards(data.awards);
        }
      } catch {
        // Keep fallback data if offline
      }
    };

    void syncAchievements();
    const onFocus = () => {
      void syncAchievements();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, [fetchAchievements]);

  useEffect(() => {
    if (!selectedAward) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAward(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedAward]);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className={
        standalone
          ? "py-14 sm:py-20 bg-transparent"
          : "scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!standalone && (
          <div className="relative flex flex-col items-center gap-4">
            <SectionHeading
              eyebrow="Milestones & Recognition"
              title="Student Loans & Company Achievements"
              subtitle="Live student loan count and company awards across our Surat Head Office and Ahmedabad Branch."
              align="center"
              theme="light"
            />
            <button
              type="button"
              onClick={() => void handleManualRefresh()}
              aria-label="Sync achievements and student count"
              title="Sync live count from achievements-data/achievements.json"
              className="md:absolute md:right-0 md:bottom-0 h-10 px-3.5 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Sync Count</span>
            </button>
          </div>
        )}

        {/* Student Loans & Key Metrics */}
        <div
          id="achievements-heading"
          className={`${
            standalone ? "" : "mt-10"
          } grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5`}
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 flex flex-col justify-between text-navy-primary shadow-[0_12px_32px_rgba(16,35,63,0.07)] hover:border-gold/70 hover:bg-white/80 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-primary/5 border border-navy-primary/15 flex items-center justify-center">
                    <StatIcon id={stat.id} />
                  </div>
                  {stat.isPlaceholder && (
                    <span className="rounded-full border border-gold/40 bg-gold/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9E7424]">
                      Editable Count
                    </span>
                  )}
                </div>

                <p className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-[#9E7424]">
                  {stat.value}
                </p>
                <h3 className="mt-1.5 font-heading text-sm font-bold text-navy-primary">
                  {stat.label}
                </h3>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {stat.note}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Company Awards & Recognitions */}
        <div className="mt-14">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-primary">
                Company Awards &amp; Recognitions
              </h3>
              <p className="text-sm text-ink-muted mt-1">
                Trophies, appreciation awards, and certificates of excellence
                received — click any award to view full photo.
              </p>
            </div>

            {!standalone && (
              <Link
                href="/achievements"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary hover:text-[#9E7424] transition-colors"
              >
                <span>Open Achievements Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, idx) => (
              <motion.article
                key={award.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl overflow-hidden shadow-[0_12px_32px_rgba(16,35,63,0.07)] hover:border-gold hover:bg-white/80 transition-all duration-300 flex flex-col"
              >
                {award.image ? (
                  <button
                    type="button"
                    onClick={() => setSelectedAward(award)}
                    aria-label={`View full photo of ${award.title}`}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-navy-dark/90 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Image
                      src={award.image}
                      alt={`${award.title} — ${award.issuer}`}
                      width={600}
                      height={450}
                      unoptimized
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-2 bottom-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-dark/90 border border-gold/50 px-3 py-1 text-[11px] font-semibold text-gold-light shadow-md">
                        <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Click to View</span>
                      </span>
                    </div>
                  </button>
                ) : null}

                <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#9E7424]">
                        <Award className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{award.issuer}</span>
                      </span>
                      {award.year && (
                        <span className="text-[11px] font-medium text-ink-muted">
                          {award.year}
                        </span>
                      )}
                    </div>

                    <h4 className="font-heading text-base font-bold text-navy-primary leading-snug">
                      {award.title}
                    </h4>

                    <p className="text-xs sm:text-sm leading-relaxed text-ink-muted">
                      {award.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Award Photo Lightbox Modal */}
      <AnimatePresence>
        {selectedAward && selectedAward.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedAward(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedAward.title}
            className="fixed inset-0 z-50 bg-navy-dark/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white/95 backdrop-blur-xl border border-gold/45 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-navy-primary text-white border-b border-gold/25">
                <div className="min-w-0">
                  <p className="font-heading text-sm sm:text-base font-bold truncate">
                    {selectedAward.title}
                  </p>
                  <p className="text-xs text-gold-light">
                    {selectedAward.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAward(null)}
                  aria-label="Close award preview"
                  className="w-9 h-9 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="bg-surface/60 p-3 sm:p-5 flex flex-col items-center gap-3">
                <Image
                  src={selectedAward.image}
                  alt={`${selectedAward.title} — ${selectedAward.issuer}`}
                  width={900}
                  height={900}
                  unoptimized
                  className="max-h-[70vh] w-auto object-contain rounded-xl"
                />
                <p className="text-xs sm:text-sm text-ink-muted text-center max-w-lg">
                  {selectedAward.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
