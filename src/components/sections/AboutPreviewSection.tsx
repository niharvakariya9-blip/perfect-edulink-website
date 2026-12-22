"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AboutAdvisoryIllustration } from "@/components/FinancialIllustrations";

const ABOUT_PILLARS = [
  "Clear guidance across Education, Home, Mortgage & Agriculture loans",
  "Honest discussion of documentation & lender evaluation steps",
  "Zero misleading approval guarantees or fabricated rate claims",
];

export function AboutPreviewSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-heading"
      className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <AboutAdvisoryIllustration />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 space-y-6 rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-6 sm:p-8 shadow-[0_14px_40px_rgba(16,35,63,0.07)]"
          >
            <div className="inline-flex items-center gap-2">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
                About Perfect Edulink Pvt. Ltd.
              </span>
            </div>

            <h2
              id="about-preview-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-primary tracking-tight leading-tight"
            >
              A Customer-First Loan Consultancy Built on Clarity &amp; Trust
            </h2>

            <p className="text-base leading-relaxed text-ink-muted">
              Applying for credit—whether for a family home, higher education,
              or business expansion—involves detailed documentation and varied
              lender criteria. Perfect Edulink Pvt. Ltd. acts as your dedicated
              consultancy and application assistance partner, simplifying each
              step while keeping expectations transparent.
            </p>

            <ul className="space-y-3">
              {ABOUT_PILLARS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-navy-primary font-medium"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-primary/90 hover:bg-navy-dark backdrop-blur-md px-6 py-3 text-sm font-semibold text-white transition-colors shadow-sm"
              >
                <span>Read Our Story, Mission &amp; Values</span>
                <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
              </Link>
              <Link
                href="#apply-now"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/75 backdrop-blur-md px-5 py-3 text-sm font-semibold text-navy-primary hover:border-gold hover:bg-white transition-colors"
              >
                <span>Submit an Enquiry</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
