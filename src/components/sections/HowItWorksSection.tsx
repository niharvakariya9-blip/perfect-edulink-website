"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/siteContent";
import { SectionHeading } from "@/components/SectionHeading";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-16 sm:py-24 bg-transparent text-navy-primary relative overflow-hidden border-t border-navy-primary/10"
    >
      {/* Subtle decorative gold lines */}
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="How It Works"
          subtitle="A transparent four-step consultancy workflow designed to keep your application organized from initial enquiry to follow-up."
          theme="light"
        />

        {/* Desktop Horizontal Timeline (lg+) */}
        <div id="how-it-works-heading" className="hidden lg:block mt-14 relative">
          {/* Connecting line */}
          <div
            className="absolute top-7 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-gold/40 via-gold to-gold/40"
            aria-hidden="true"
          />

          <div className="grid grid-cols-4 gap-6 relative">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="w-14 h-14 rounded-full bg-white/85 backdrop-blur-md border-2 border-gold flex items-center justify-center shadow-[0_8px_22px_rgba(16,35,63,0.12)] z-10">
                  <span className="font-heading text-lg font-bold text-navy-primary">
                    0{item.step}
                  </span>
                </div>

                {/* Step Card */}
                <div className="mt-6 w-full flex-1 rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 p-6 shadow-[0_12px_32px_rgba(16,35,63,0.06)] hover:border-gold/70 hover:bg-white/80 transition-all">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7424] mb-2">
                    Step {item.step} &middot; {item.detail}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline (<lg) */}
        <div className="lg:hidden mt-10 relative pl-8 sm:pl-10 space-y-6">
          {/* Vertical Spine */}
          <div
            className="absolute left-3.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold via-gold/70 to-gold/25"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Node */}
              <div className="absolute -left-8 sm:-left-10 top-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 backdrop-blur-md border-2 border-gold flex items-center justify-center shadow-sm">
                <span className="text-xs font-bold text-navy-primary">
                  {item.step}
                </span>
              </div>

              <div className="rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 p-5 sm:p-6 shadow-[0_10px_28px_rgba(16,35,63,0.06)]">
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E7424] mb-1.5">
                  Step {item.step} &middot; {item.detail}
                </span>
                <h3 className="font-heading text-base sm:text-lg font-bold text-navy-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
