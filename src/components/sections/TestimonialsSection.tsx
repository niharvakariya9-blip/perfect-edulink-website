"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Quote,
  Star,
} from "lucide-react";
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
  loaded: boolean;
  source: "google_places_api" | "local_json";
  businessName: string;
  googleMapsUrl: string;
  rating: number | null;
  userRatingCount: number | null;
  reviews: GoogleReviewEntry[];
}

const DEFAULT_GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Perfect+EduLink+Pvt+Ltd+Millennium+Business+Hub-1+Varachha+Main+Rd+Surat+395013";

function GoogleBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 shrink-0"
      aria-hidden="true"
    >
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

function StarRow({ count }: { count: number }) {
  const rounded = Math.max(1, Math.min(5, Math.round(count)));
  return (
    <div
      className="inline-flex items-center gap-0.5"
      aria-label={`${rounded} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star
          key={idx}
          className={`w-4 h-4 ${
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

export function TestimonialsSection() {
  const [state, setState] = useState<GoogleReviewsState>({
    loaded: false,
    source: "local_json",
    businessName: "Perfect EduLink Pvt. Ltd.",
    googleMapsUrl: DEFAULT_GOOGLE_MAPS_URL,
    rating: null,
    userRatingCount: null,
    reviews: [],
  });
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadGoogleReviews() {
      // 1. Try dynamic server route (/api/google-reviews) for live Google Places API reviews
      try {
        const apiRes = await fetch(withBasePath("/api/google-reviews"), {
          cache: "no-store",
        });
        const contentType = apiRes.headers.get("content-type") || "";
        if (apiRes.ok && contentType.includes("application/json")) {
          const data = (await apiRes.json()) as Partial<GoogleReviewsState>;
          if (active) {
            setState({
              loaded: true,
              source: data.source || "local_json",
              businessName: data.businessName || "Perfect EduLink Pvt. Ltd.",
              googleMapsUrl: data.googleMapsUrl || DEFAULT_GOOGLE_MAPS_URL,
              rating: typeof data.rating === "number" ? data.rating : null,
              userRatingCount:
                typeof data.userRatingCount === "number"
                  ? data.userRatingCount
                  : null,
              reviews: Array.isArray(data.reviews) ? data.reviews : [],
            });
            return;
          }
        }
      } catch {
        // Static builds fall back to /data/google-reviews.json below
      }

      // 2. Fallback to static JSON file (/data/google-reviews.json)
      try {
        const jsonRes = await fetch(withBasePath("/data/google-reviews.json"), {
          cache: "no-store",
        });
        if (jsonRes.ok) {
          const data = (await jsonRes.json()) as Partial<GoogleReviewsState>;
          if (active) {
            setState({
              loaded: true,
              source: "local_json",
              businessName: data.businessName || "Perfect EduLink Pvt. Ltd.",
              googleMapsUrl: data.googleMapsUrl || DEFAULT_GOOGLE_MAPS_URL,
              rating: typeof data.rating === "number" ? data.rating : null,
              userRatingCount:
                typeof data.userRatingCount === "number"
                  ? data.userRatingCount
                  : null,
              reviews: Array.isArray(data.reviews) ? data.reviews : [],
            });
            return;
          }
        }
      } catch {
        // Keep clean default state
      }

      if (active) {
        setState((prev) => ({ ...prev, loaded: true }));
      }
    }

    loadGoogleReviews();
    return () => {
      active = false;
    };
  }, []);

  const total = state.reviews.length;
  const current = total > 0 ? state.reviews[activeIndex % total] : null;

  const handlePrev = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Google Reviews"
          title="Customer Feedback Showcase"
          subtitle="Explore verified Google Business Profile feedback and ratings for Perfect EduLink Pvt. Ltd."
          theme="light"
        />

        {/* Google Profile Header Summary Card */}
        <div
          id="testimonials-heading"
          className="mt-8 rounded-2xl border border-white/85 bg-white/75 backdrop-blur-xl px-5 py-4 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_10px_30px_rgba(16,35,63,0.06)]"
        >
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shadow-sm shrink-0">
              <GoogleBadgeIcon />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-base sm:text-lg font-bold text-navy-primary">
                  {state.businessName}
                </h3>
                <span className="rounded-full bg-gold/20 border border-gold/45 px-2.5 py-0.5 text-[11px] font-semibold text-navy-primary">
                  Google Business Profile
                </span>
              </div>
              {state.rating !== null ? (
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-ink-muted">
                  <span className="font-bold text-navy-primary">
                    {state.rating.toFixed(1)}
                  </span>
                  <StarRow count={state.rating} />
                  {state.userRatingCount !== null && (
                    <span>({state.userRatingCount} Google Reviews)</span>
                  )}
                </div>
              ) : (
                <p className="mt-0.5 text-xs sm:text-sm text-ink-muted flex items-center gap-1.5">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#9E7424] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Surat Head Office · Varachha Main Road</span>
                </p>
              )}
            </div>
          </div>

          <a
            href={state.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-5 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors shrink-0"
          >
            <span>View Google Reviews</span>
            <ExternalLink
              className="w-3.5 h-3.5 text-gold-light"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* Live Google Review Carousel OR Honest Direct Google Link Panel */}
        {current ? (
          <div className="mt-6 relative rounded-3xl bg-white/70 backdrop-blur-xl text-navy-primary p-7 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(16,35,63,0.09)] border border-white/85">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-navy-primary flex items-center justify-center">
                  <Quote
                    className="w-5 h-5 text-gold-light"
                    aria-hidden="true"
                  />
                </div>
                <StarRow count={current.rating} />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-navy-primary">
                <GoogleBadgeIcon />
                <span>Posted on Google</span>
              </span>
            </div>

            <div className="min-h-[130px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6 w-full"
                >
                  <blockquote className="font-heading text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed text-navy-primary">
                    &ldquo;{current.text}&rdquo;
                  </blockquote>

                  <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-heading font-bold text-[#9E7424]">
                        {current.authorName}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-muted">
                        {current.relativeTimeDescription}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {total > 1 && (
              <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Google reviews slides"
                >
                  {state.reviews.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`View Google review ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === activeIndex
                          ? "w-8 bg-gold"
                          : "w-2.5 bg-navy-primary/20 hover:bg-navy-primary/40"
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Google review"
                    className="w-10 h-10 rounded-xl border border-slate-300/80 bg-white/75 flex items-center justify-center text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Google review"
                    className="w-10 h-10 rounded-xl border border-slate-300/80 bg-white/75 flex items-center justify-center text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 rounded-3xl bg-white/70 backdrop-blur-xl text-navy-primary p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.09)] border border-white/85 text-center space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-navy-primary/5 border border-navy-primary/15 px-4 py-1.5 text-xs font-semibold text-navy-primary">
              <GoogleBadgeIcon />
              <span>Authentic Google Reviews</span>
            </div>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-primary">
              Read Verified Client Reviews Directly on Google
            </h3>

            <p className="text-sm sm:text-base text-ink-muted max-w-2xl mx-auto leading-relaxed">
              We publish only genuine, verified reviews from{" "}
              <strong className="text-navy-primary">
                Perfect EduLink Pvt. Ltd.
              </strong>{" "}
              on Google. Click below to read real student and borrower experiences
              directly on our official Google Business Profile, or connect{" "}
              <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">
                GOOGLE_PLACES_API_KEY
              </code>{" "}
              to mirror them automatically here.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <a
                href={state.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-6 py-3 text-sm font-semibold shadow-sm transition-colors"
              >
                <span>Open Google Reviews</span>
                <ExternalLink
                  className="w-4 h-4 text-gold-light"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
