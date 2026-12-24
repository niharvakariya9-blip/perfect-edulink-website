"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Quote,
  Star,
  X,
} from "lucide-react";
import googleReviewsFallback from "../../../public/data/google-reviews.json";
import { SectionHeading } from "@/components/SectionHeading";
import { withBasePath } from "@/lib/basePath";

interface GoogleReviewEntry {
  id: string;
  authorName: string;
  authorPhotoUrl?: string;
  rating: number;
  relativeTimeDescription: string;
  text: string;
  publishTime?: string;
}

interface GoogleReviewsState {
  source: "google_places_api" | "local_json";
  businessName: string;
  googleMapsUrl: string;
  rating: number | null;
  userRatingCount: number | null;
  reviews: GoogleReviewEntry[];
}

function GoogleBadgeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28V6.61H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.61l4 3.11c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRow({ count, size = "sm" }: { count: number; size?: "sm" | "md" }) {
  const rounded = Math.max(1, Math.min(5, Math.round(count)));
  const iconClass = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rounded} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`${iconClass} ${
            idx < rounded
              ? "text-[#F4B400] fill-[#F4B400]"
              : "text-slate-300 fill-slate-200"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function ReviewerAvatar({
  name,
  photoUrl,
  sizeClass = "w-14 h-14",
}: {
  name: string;
  photoUrl?: string;
  sizeClass?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border-2 border-gold/60 bg-navy-primary text-gold-light flex items-center justify-center shadow-sm shrink-0`}
    >
      {photoUrl && !imgFailed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photoUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      ) : (
        <span className="font-heading text-sm font-bold tracking-wide">
          {initials || "G"}
        </span>
      )}
    </div>
  );
}

export function TestimonialsSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [state, setState] = useState<GoogleReviewsState>({
    source: "local_json",
    businessName: googleReviewsFallback.businessName,
    googleMapsUrl: googleReviewsFallback.googleMapsUrl,
    rating: googleReviewsFallback.rating,
    userRatingCount: googleReviewsFallback.userRatingCount,
    reviews: googleReviewsFallback.reviews,
  });
  const [selectedReviewIndex, setSelectedReviewIndex] = useState<number | null>(
    null
  );

  useEffect(() => {
    let active = true;

    async function syncGoogleReviews() {
      try {
        const apiRes = await fetch(withBasePath("/api/google-reviews"), {
          cache: "no-store",
        });
        const contentType = apiRes.headers.get("content-type") || "";
        if (apiRes.ok && contentType.includes("application/json")) {
          const data = (await apiRes.json()) as Partial<GoogleReviewsState>;
          if (active && Array.isArray(data.reviews) && data.reviews.length > 0) {
            setState({
              source: data.source || "local_json",
              businessName: data.businessName || googleReviewsFallback.businessName,
              googleMapsUrl:
                data.googleMapsUrl || googleReviewsFallback.googleMapsUrl,
              rating:
                typeof data.rating === "number"
                  ? data.rating
                  : googleReviewsFallback.rating,
              userRatingCount:
                typeof data.userRatingCount === "number"
                  ? data.userRatingCount
                  : googleReviewsFallback.userRatingCount,
              reviews: data.reviews,
            });
          }
        }
      } catch {
        // Static export uses imported googleReviewsFallback cleanly
      }
    }

    syncGoogleReviews();
    return () => {
      active = false;
    };
  }, []);

  const reviews = state.reviews;
  const selectedReview =
    selectedReviewIndex !== null && reviews[selectedReviewIndex]
      ? reviews[selectedReviewIndex]
      : null;

  useEffect(() => {
    if (selectedReviewIndex === null || reviews.length === 0) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedReviewIndex(null);
      if (e.key === "ArrowLeft") {
        setSelectedReviewIndex((prev) =>
          prev === null ? null : (prev - 1 + reviews.length) % reviews.length
        );
      }
      if (e.key === "ArrowRight") {
        setSelectedReviewIndex((prev) =>
          prev === null ? null : (prev + 1) % reviews.length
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
  }, [selectedReviewIndex, reviews.length]);

  const scrollTrack = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Google Rating Badge + Scroll Controls (matches Education Loan Milestones) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <SectionHeading
              eyebrow="Google Reviews"
              title="Customer Feedback Showcase"
              subtitle="Verified Google Business Profile reviews from students and borrowers assisted by Perfect EduLink Pvt. Ltd."
              align="left"
              theme="light"
            />
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-white/85 bg-white/75 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm shadow-sm">
              <GoogleBadgeIcon />
              <span className="font-bold text-navy-primary">
                {state.rating !== null ? state.rating.toFixed(1) : "5.0"}
              </span>
              <StarRow count={state.rating ?? 5} />
              <span className="text-ink-muted">
                ({state.userRatingCount ?? reviews.length} Google Reviews)
              </span>
            </div>
          </div>

          <div
            id="testimonials-heading"
            className="flex flex-wrap items-center gap-2.5 self-start md:self-end"
          >
            <a
              href={state.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-4 rounded-xl bg-navy-primary hover:bg-navy-dark text-white inline-flex items-center gap-2 text-xs font-semibold shadow-sm transition-colors"
            >
              <span>View on Google</span>
              <ExternalLink
                className="w-3.5 h-3.5 text-gold-light"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={() => scrollTrack("left")}
              aria-label="Scroll Google reviews left"
              className="w-10 h-10 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack("right")}
              aria-label="Scroll Google reviews right"
              className="w-10 h-10 rounded-xl border border-white/80 bg-white/70 backdrop-blur-md text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable 10-Review Track: Top Small Photo + Review Below */}
        <div
          ref={scrollContainerRef}
          className="mt-8 flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
        >
          {reviews.map((review, index) => (
            <motion.button
              key={review.id}
              type="button"
              onClick={() => setSelectedReviewIndex(index)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.35,
                delay: Math.min(index * 0.03, 0.25),
              }}
              className="group relative shrink-0 w-72 sm:w-80 snap-start rounded-2xl bg-white/75 backdrop-blur-xl border border-white/85 p-5 shadow-[0_10px_28px_rgba(16,35,63,0.07)] hover:border-gold hover:bg-white/90 hover:shadow-[0_14px_34px_rgba(16,35,63,0.12)] transition-all duration-300 text-left flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
              aria-label={`Read Google review by ${review.authorName}`}
            >
              <div>
                {/* Top Row: Small Photo + Reviewer Identity + Google Star Rating */}
                <div className="flex flex-col items-center text-center pb-4 border-b border-slate-200/80 relative">
                  <span className="absolute top-0 right-0 inline-flex items-center gap-1 rounded-full bg-white border border-slate-200/90 px-2 py-0.5 text-[10px] font-semibold text-navy-primary shadow-xs">
                    <GoogleBadgeIcon className="w-3 h-3" />
                    <span>Google</span>
                  </span>

                  <ReviewerAvatar
                    name={review.authorName}
                    photoUrl={review.authorPhotoUrl}
                    sizeClass="w-16 h-16"
                  />

                  <p className="mt-3 font-heading text-sm sm:text-base font-bold text-navy-primary truncate max-w-full">
                    {review.authorName}
                  </p>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <StarRow count={review.rating} />
                    <span className="text-[11px] text-ink-muted">
                      {review.relativeTimeDescription}
                    </span>
                  </div>
                </div>

                {/* Below: Student Google Review */}
                <div className="mt-4 relative">
                  <Quote
                    className="w-4 h-4 text-gold/75 mb-1.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-5">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#9E7424] group-hover:underline">
                  Read Full Review
                </span>
                <span className="text-ink-muted font-medium">#{index + 1}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Full Review Lightbox Modal on Card Click */}
      <AnimatePresence>
        {selectedReview && selectedReviewIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedReviewIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Google review by ${selectedReview.authorName}`}
            className="fixed inset-0 z-50 bg-navy-dark/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl bg-white/95 backdrop-blur-xl border border-gold/45 p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <button
                type="button"
                onClick={() => setSelectedReviewIndex(null)}
                aria-label="Close review modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-xl border border-slate-200 bg-white text-navy-primary hover:border-gold flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-4 pr-10">
                <ReviewerAvatar
                  name={selectedReview.authorName}
                  photoUrl={selectedReview.authorPhotoUrl}
                  sizeClass="w-16 h-16"
                />
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    {selectedReview.authorName}
                  </h3>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <StarRow count={selectedReview.rating} size="md" />
                    <span className="text-xs text-ink-muted">
                      {selectedReview.relativeTimeDescription}
                    </span>
                  </div>
                </div>
              </div>

              <blockquote className="text-sm sm:text-base text-navy-primary leading-relaxed bg-slate-50/90 border border-slate-200/80 rounded-2xl p-5">
                &ldquo;{selectedReview.text}&rdquo;
              </blockquote>

              <div className="flex items-center justify-between pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted">
                  <GoogleBadgeIcon />
                  <span>Posted on Google · {state.businessName}</span>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedReviewIndex(
                        (prev) =>
                          ((prev ?? 0) - 1 + reviews.length) % reviews.length
                      )
                    }
                    aria-label="Previous review"
                    className="w-9 h-9 rounded-xl border border-slate-300 bg-white text-navy-primary hover:border-gold flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedReviewIndex(
                        (prev) => ((prev ?? 0) + 1) % reviews.length
                      )
                    }
                    aria-label="Next review"
                    className="w-9 h-9 rounded-xl border border-slate-300 bg-white text-navy-primary hover:border-gold flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
