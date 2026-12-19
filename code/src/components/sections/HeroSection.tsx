"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Shield,
  Sparkles,
} from "lucide-react";
import { HeroFinancialIllustration } from "@/components/FinancialIllustrations";
import { WorldMapBackdrop } from "@/components/WorldMapBackdrop";

const TRUST_HIGHLIGHTS = [
  "Personalized Loan Guidance",
  "Documentation Checklist Support",
  "Multiple Loan Categories",
  "Transparent Communication",
];

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-navy-dark pt-32 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Navy & Gold World Map Background */}
      <WorldMapBackdrop />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Brand Message & Glass CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 sm:space-y-7"
          >
            {/* Glass Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-medium text-gold-light shadow-[0_4px_18px_rgba(0,0,0,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
              <span>PERFECT EDULINK PVT. LTD. &middot; Loan Consultancy</span>
            </div>

            <h1
              id="hero-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-extrabold text-white tracking-tight leading-[1.14]"
            >
              Reach Your{" "}
              <span className="text-gold-light">Dream With Loan</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              At Perfect Edulink Pvt. Ltd., we simplify your loan journey with
              personalized consultancy and assistance across multiple loan
              solutions.
            </p>

            {/* Primary & Secondary Translucent Glass CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <Link
                href="#services"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gold/75 hover:bg-gold/90 backdrop-blur-md border border-gold-light/65 px-6 py-3.5 text-sm sm:text-base font-semibold text-navy-dark shadow-[0_10px_28px_rgba(214,173,96,0.25)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light"
              >
                <span>Explore Loan Options</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="#emi-calculator"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] hover:bg-white/20 hover:border-gold-light/70 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Calculator className="w-4 h-4 text-gold-light" aria-hidden="true" />
                <span>Calculate Your EMI</span>
              </Link>
            </div>

            {/* Honest Trust-Oriented Information Glass Panel */}
            <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 sm:p-5 space-y-3 shadow-[0_8px_28px_rgba(0,0,0,0.18)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TRUST_HIGHLIGHTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-100"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <p className="flex items-start gap-2 text-xs text-slate-300 pt-1">
                <Shield
                  className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Advisory &amp; application assistance only. Final approval,
                  rates, and terms remain subject to the respective lender&apos;s
                  assessment.
                </span>
              </p>
            </div>
          </motion.div>

          {/* Right Column: Translucent Glass Advisory Card */}
          <div className="lg:col-span-5">
            <HeroFinancialIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
