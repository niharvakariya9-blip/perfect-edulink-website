"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, RefreshCw, X, ZoomIn } from "lucide-react";
import { GALLERY_PHOTOS, type GalleryPhoto } from "@/data/gallery";
import { SectionHeading } from "@/components/SectionHeading";

export function StudentGallerySection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [photos, setPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchGalleryData = useCallback(async () => {
    const res = await fetch("/api/gallery", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { photos?: GalleryPhoto[] };
    return Array.isArray(data.photos) ? data.photos : null;
  }, []);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      const nextPhotos = await fetchGalleryData();
      if (nextPhotos) {
        setPhotos(nextPhotos);
        setSelectedIndex((prev) =>
          prev !== null && prev >= nextPhotos.length ? null : prev
        );
      }
    } catch {
      // Keep fallback photos if offline
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const syncGallery = async () => {
      try {
        const nextPhotos = await fetchGalleryData();
        if (!cancelled && nextPhotos) {
          setPhotos(nextPhotos);
          setSelectedIndex((prev) =>
            prev !== null && prev >= nextPhotos.length ? null : prev
          );
        }
      } catch {
        // Keep fallback photos if offline
      }
    };

    void syncGallery();
    const onFocus = () => {
      void syncGallery();
    };
    window.addEventListener("focus", onFocus);
    return () => {
      cancelled = true;
      window.removeEventListener("focus", onFocus);
    };
  }, [fetchGalleryData]);

  const selectedPhoto =
    selectedIndex !== null && photos[selectedIndex]
      ? photos[selectedIndex]
      : null;

  const scrollTrack = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const handleModalPrev = () => {
    if (photos.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  };

  const handleModalNext = () => {
    if (photos.length === 0) return;
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  };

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
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="scroll-mt-28 py-14 sm:py-20 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Horizontal Scroll Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Student Gallery"
            title="Education Loan Milestones"
            subtitle="Swipe or scroll horizontally and click any photo to inspect it in full view."
            align="left"
            theme="light"
          />

          <div
            id="gallery-heading"
            className="flex items-center gap-2.5 self-start md:self-end"
          >
            <button
              type="button"
              onClick={() => void handleManualRefresh()}
              aria-label="Refresh gallery photos"
              title="Sync photos from public/gallery folder"
              className="h-10 px-3 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light inline-flex items-center gap-1.5 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Sync ({photos.length})</span>
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              aria-label="Scroll gallery left"
              className="w-10 h-10 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              aria-label="Scroll gallery right"
              className="w-10 h-10 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Photo Track */}
        {photos.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white/65 backdrop-blur-xl p-8 text-center text-sm text-ink-muted">
            No images found in <code className="font-mono">public/gallery</code>.
            Add `.jpg`, `.jpeg`, `.png`, or `.webp` files there and click Sync.
          </div>
        ) : (
          <div
            ref={scrollContainerRef}
            className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
          >
            {photos.map((photo, index) => (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.03, 0.25),
                }}
                className="group relative shrink-0 w-64 sm:w-72 snap-start rounded-2xl bg-white/70 backdrop-blur-xl border border-white/80 p-2.5 shadow-[0_10px_28px_rgba(16,35,63,0.07)] hover:border-gold hover:bg-white/85 hover:shadow-[0_14px_34px_rgba(16,35,63,0.12)] transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                aria-label={`View photo of ${photo.studentName} (${photo.destination})`}
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white/90 border border-slate-200/70">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={420}
                    height={420}
                    unoptimized
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {/* Hover View Indicator */}
                  <div className="absolute inset-x-2 bottom-2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-dark/90 border border-gold/50 px-3 py-1 text-[11px] font-semibold text-gold-light shadow-md">
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Click to View</span>
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-bold text-navy-primary truncate">
                      {photo.studentName}
                    </p>
                    <p className="text-xs text-ink-muted truncate">
                      {photo.destination}
                    </p>
                  </div>
                  <span className="shrink-0 text-[11px] font-semibold text-[#9E7424] bg-gold/15 border border-gold/35 rounded-md px-2 py-0.5">
                    #{index + 1}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Click-to-View Lightbox Modal */}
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
            aria-label={`${selectedPhoto.studentName} — ${selectedPhoto.destination}`}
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
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-navy-primary text-white border-b border-gold/25">
                <div className="min-w-0">
                  <p className="font-heading text-sm sm:text-base font-bold truncate">
                    {selectedPhoto.studentName}
                  </p>
                  <p className="text-xs text-gold-light">
                    {selectedPhoto.destination} &middot; Photo{" "}
                    {selectedIndex + 1} of {photos.length}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close photo preview"
                  className="w-9 h-9 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Full Photo Area */}
              <div className="relative bg-white p-3 sm:p-5 flex items-center justify-center">
                <div className="relative w-full max-w-[540px] aspect-square mx-auto">
                  <Image
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    width={900}
                    height={900}
                    unoptimized
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>

                {/* Prev / Next Controls inside Modal */}
                <button
                  type="button"
                  onClick={handleModalPrev}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-primary/90 text-white border border-gold/50 hover:bg-navy-dark flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleModalNext}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-primary/90 text-white border border-gold/50 hover:bg-navy-dark flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
