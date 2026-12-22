"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Info } from "lucide-react";
import { TESTIMONIALS_DEMO } from "@/data/siteContent";
import { SectionHeading } from "@/components/SectionHeading";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = TESTIMONIALS_DEMO.length;
  const current = TESTIMONIALS_DEMO[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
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
          eyebrow="Client Stories (Demo)"
          title="Customer Feedback Showcase"
          subtitle="Structured placeholder layout ready to feature verified client testimonials upon launch."
          theme="light"
        />

        {/* Clear Editable Demo Content Notice */}
        <div
          id="testimonials-heading"
          className="mt-8 rounded-2xl border border-gold/50 bg-gold/15 backdrop-blur-md px-4 py-3 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-navy-primary text-center"
        >
          <Info className="w-4 h-4 text-[#9E7424] shrink-0" aria-hidden="true" />
          <span>
            <strong>Editable Demo Content:</strong> The entries below are
            illustrative placeholders for layout preview and are{" "}
            <em>not</em> published customer reviews.
          </span>
        </div>

        {/* Light Glass Carousel Card */}
        <div className="mt-8 relative rounded-3xl bg-white/65 backdrop-blur-xl text-navy-primary p-7 sm:p-10 lg:p-12 shadow-[0_18px_48px_rgba(16,35,63,0.09)] border border-white/80">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="w-11 h-11 rounded-xl bg-navy-primary flex items-center justify-center">
              <Quote className="w-5 h-5 text-gold-light" aria-hidden="true" />
            </div>
            <span className="rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy-primary">
              Demo Placeholder &middot; {current.loanCategory}
            </span>
          </div>

          <div className="min-h-[140px] sm:min-h-[120px] flex items-center">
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
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <p className="font-heading font-bold text-[#9E7424]">
                      {current.name}
                    </p>
                    <p className="text-xs sm:text-sm text-ink-muted">
                      {current.roleOrCity}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="mt-8 pt-6 border-t border-slate-200/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {TESTIMONIALS_DEMO.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View demo testimonial ${idx + 1}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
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
                aria-label="Previous demo testimonial"
                className="w-10 h-10 rounded-xl border border-slate-300/80 bg-white/75 flex items-center justify-center text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next demo testimonial"
                className="w-10 h-10 rounded-xl border border-slate-300/80 bg-white/75 flex items-center justify-center text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
