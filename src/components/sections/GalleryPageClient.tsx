"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  RefreshCw,
  X,
  ZoomIn,
} from "lucide-react";
import {
  STATIC_GALLERY_CATEGORIES,
  type GalleryCategoriesData,
  type GalleryCategoryKey,
} from "@/data/galleryCategories";
import { withBasePath } from "@/lib/basePath";

const TABS: Array<{ key: GalleryCategoryKey; label: string; folderHint: string }> = [
  {
    key: "achievement",
    label: "ACHIEVEMENT",
    folderHint: "public/awards",
  },
  {
    key: "activity",
    label: "ACTIVITY",
    folderHint: "public/gallery-photos/activity",
  },
  {
    key: "happy-clients",
    label: "HAPPY CLIENTS",
    folderHint: "public/gallery-photos/happy-clients",
  },
];

export function GalleryPageClient() {
  const [activeTab, setActiveTab] = useState<GalleryCategoryKey>("happy-clients");
  const [data, setData] = useState<GalleryCategoriesData>(
    STATIC_GALLERY_CATEGORIES
  );
  const [refreshing, setRefreshing] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const fetchCategoriesData =
    useCallback(async (): Promise<GalleryCategoriesData | null> => {
      try {
        const res = await fetch(withBasePath("/api/gallery-categories"), {
          cache: "no-store",
        });
        const ct = res.headers.get("content-type") || "";
        if (res.ok && ct.includes("application/json")) {
          const json = (await res.json()) as Partial<GalleryCategoriesData>;
          return {
            activity: Array.isArray(json.activity) ? json.activity : [],
            "happy-clients": Array.isArray(json["happy-clients"])
              ? json["happy-clients"]
              : [],
            achievement: Array.isArray(json.achievement)
              ? json.achievement
              : STATIC_GALLERY_CATEGORIES.achievement,
          };
        }
      } catch {
        // Static export uses STATIC_GALLERY_CATEGORIES fallback
      }
      return null;
    }, []);

  useEffect(() => {
    let cancelled = false;
    const syncCategories = async () => {
      const next = await fetchCategoriesData();
      if (!cancelled && next) {
        setData(next);
      }
    };
    void syncCategories();
    const onFocus = () => {
      void syncCategories();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, [fetchCategoriesData]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      const next = await fetchCategoriesData();
      if (next) {
        setData(next);
      }
    } finally {
      setRefreshing(false);
    }
  };

  const photos = data[activeTab];
  const currentTabMeta = TABS.find((t) => t.key === activeTab) ?? TABS[1];
  const selectedPhoto =
    selectedIndex !== null && photos[selectedIndex]
      ? photos[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null || photos.length === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, photos.length]);

  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      {/* Page Header */}
      <section className="bg-transparent text-navy-primary py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
            Photo Showcase
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-primary">
            Gallery
          </h1>
        </div>
      </section>

      {/* Tabs + Photo-Only Grid */}
      <section className="pb-16 sm:pb-24 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Tab Strip (ACHIEVEMENT | ACTIVITY | HAPPY CLIENTS) + Sync */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 relative">
            <div
              role="tablist"
              aria-label="Gallery categories"
              className="flex flex-wrap items-center justify-center gap-3"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setSelectedIndex(null);
                    }}
                    className={`px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-navy-primary text-white shadow-md"
                        : "bg-[#f1f3f6] text-navy-primary hover:bg-white border border-slate-200/80 hover:border-gold"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => void handleManualRefresh()}
              title={`Sync photos from ${currentTabMeta.folderHint}`}
              aria-label="Sync gallery folder photos"
              className="sm:absolute sm:right-0 inline-flex items-center gap-1.5 rounded-xl border border-white/85 bg-white/75 backdrop-blur-md px-3.5 py-2.5 text-xs font-semibold text-navy-primary hover:border-gold shadow-xs transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Sync ({photos.length})</span>
            </button>
          </div>

          {/* Photo-Only Grid */}
          {photos.length === 0 ? (
            <div className="max-w-2xl mx-auto rounded-3xl border border-dashed border-slate-300 bg-white/75 backdrop-blur-xl p-8 sm:p-10 text-center space-y-3 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-navy-primary text-gold-light flex items-center justify-center mx-auto">
                <FolderOpen className="w-6 h-6" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-lg font-bold text-navy-primary">
                Ready for {currentTabMeta.label} Photos
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Add your{" "}
                <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                  .jpg / .jpeg / .png / .webp
                </code>{" "}
                photos inside{" "}
                <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">
                  {currentTabMeta.folderHint}
                </code>{" "}
                and they will appear here automatically.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {photos.map((photo, index) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.03, 0.2),
                  }}
                  aria-label={`View ${currentTabMeta.label} photo ${index + 1}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-white/85 shadow-[0_12px_32px_rgba(16,35,63,0.08)] hover:border-gold hover:shadow-[0_16px_40px_rgba(16,35,63,0.14)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.src}
                    alt={`${currentTabMeta.label} photo ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/15 transition-colors flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-dark/90 border border-gold/50 px-3 py-1 text-[11px] font-semibold text-gold-light shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View Photo</span>
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery photo preview"
            className="fixed inset-0 z-50 bg-navy-dark/85 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl bg-white/95 p-3 sm:p-4 shadow-2xl border border-gold/45"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-navy-dark/90 text-white hover:text-gold-light flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="relative max-h-[78vh] w-full overflow-hidden rounded-2xl bg-slate-100 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedPhoto.src}
                  alt={`${currentTabMeta.label} photo ${selectedIndex + 1}`}
                  className="max-h-[78vh] w-auto object-contain"
                />
              </div>

              {photos.length > 1 && (
                <div className="mt-3 flex items-center justify-between px-2">
                  <span className="text-xs font-semibold text-navy-primary">
                    {currentTabMeta.label} · {selectedIndex + 1} / {photos.length}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (prev) =>
                            ((prev ?? 0) - 1 + photos.length) % photos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="w-9 h-9 rounded-xl border border-slate-300 bg-white text-navy-primary hover:border-gold flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (prev) => ((prev ?? 0) + 1) % photos.length
                        )
                      }
                      aria-label="Next photo"
                      className="w-9 h-9 rounded-xl border border-slate-300 bg-white text-navy-primary hover:border-gold flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
