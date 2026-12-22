"use client";

import { motion } from "framer-motion";
import { Compass, FileCheck2, Calculator, ShieldCheck } from "lucide-react";

export function HeroFinancialIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Subtle Gold Glow Behind Card */}
      <div
        className="absolute -inset-4 rounded-3xl bg-gold/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Architectural Glass Advisory Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        className="relative rounded-3xl border border-white/20 bg-white/[0.07] backdrop-blur-md p-6 sm:p-8 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
              Structured Loan Advisory
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-200 border border-white/20 bg-white/5 rounded-full px-2.5 py-0.5">
            Consultancy Desk
          </span>
        </div>

        {/* Custom Geometric Financial SVG Artwork (Frosted Glass Inner Panel) */}
        <div className="rounded-2xl bg-navy-dark/30 backdrop-blur-sm border border-white/15 p-5 mb-6">
          <svg
            viewBox="0 0 380 165"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Financial planning and structured loan progression illustration"
            className="w-full h-auto"
          >
            {/* Subtle horizontal guide lines */}
            <line x1="20" y1="35" x2="360" y2="35" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="20" y1="75" x2="360" y2="75" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="20" y1="115" x2="360" y2="115" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="20" y1="145" x2="360" y2="145" stroke="rgba(214,173,96,0.35)" strokeWidth="1.2" />

            {/* Ascending Navy & Gold Pillars */}
            <rect x="40" y="102" width="32" height="43" rx="6" fill="#18345E" stroke="rgba(214,173,96,0.35)" />
            <rect x="94" y="84" width="32" height="61" rx="6" fill="#1F4073" stroke="rgba(214,173,96,0.4)" />
            <rect x="148" y="68" width="32" height="77" rx="6" fill="#18345E" stroke="rgba(214,173,96,0.45)" />
            <rect x="202" y="50" width="32" height="95" rx="6" fill="#D6AD60" fillOpacity="0.88" />
            <rect x="256" y="34" width="32" height="111" rx="6" fill="#F0D9A5" fillOpacity="0.92" />
            <rect x="310" y="20" width="32" height="125" rx="6" fill="#D6AD60" />

            {/* Smooth Ascending Curve */}
            <path
              d="M56 96 C 110 78, 175 62, 218 46 C 260 30, 295 22, 326 15"
              stroke="#F0D9A5"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="5 4"
            />
            <circle cx="56" cy="96" r="4" fill="#D6AD60" />
            <circle cx="218" cy="46" r="4" fill="#F0D9A5" />
            <circle cx="326" cy="15" r="5" fill="#FFFFFF" stroke="#D6AD60" strokeWidth="2.5" />
          </svg>
        </div>

        {/* 3 Clean Glass Pillar Rows (Zero fake stats) */}
        <div className="space-y-3">
          <div className="flex items-center gap-3.5 rounded-xl bg-white/[0.08] backdrop-blur-sm border border-white/15 px-4 py-3">
            <div className="w-9 h-9 rounded-lg bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4 text-gold-light" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Category Assessment</p>
              <p className="text-xs text-slate-200">
                Aligning loan structures with your financial goal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl bg-white/[0.08] backdrop-blur-sm border border-white/15 px-4 py-3">
            <div className="w-9 h-9 rounded-lg bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-4 h-4 text-gold-light" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Documentation Readiness</p>
              <p className="text-xs text-slate-200">
                Organized checklists before lender submission
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl bg-white/[0.08] backdrop-blur-sm border border-white/15 px-4 py-3">
            <div className="w-9 h-9 rounded-lg bg-gold/20 border border-gold/40 flex items-center justify-center shrink-0">
              <Calculator className="w-4 h-4 text-gold-light" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Transparent EMI Planning</p>
              <p className="text-xs text-slate-200">
                Indicative monthly budgeting across tenure options
              </p>
            </div>
          </div>
        </div>

        {/* Floating Corner Trust Pill */}
        <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
            Honest Advisory Process
          </span>
          <span className="text-gold-light font-medium">4 Loan Categories</span>
        </div>
      </motion.div>
    </div>
  );
}

export function AboutAdvisoryIllustration() {
  return (
    <div className="relative rounded-3xl bg-white/[0.07] backdrop-blur-xl p-6 sm:p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.32)] overflow-hidden">
      <div
        className="absolute top-0 right-0 w-44 h-44 bg-gold/10 rounded-full blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 420 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Perfect Edulink Pvt. Ltd. architectural pillars and client-first consultancy illustration"
        className="w-full h-auto relative z-10"
      >
        <rect x="12" y="12" width="396" height="246" rx="18" fill="rgba(9,23,43,0.45)" stroke="rgba(214,173,96,0.35)" />
        {/* Architectural Roof */}
        <path d="M68 92L210 38L352 92" stroke="#D6AD60" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="64" y="92" width="292" height="12" rx="4" fill="#163056" stroke="#D6AD60" strokeWidth="1.2" />

        {/* 4 Classical Advisory Pillars */}
        <rect x="92" y="114" width="34" height="94" rx="5" fill="#18345E" stroke="rgba(240,217,165,0.45)" />
        <rect x="156" y="114" width="34" height="94" rx="5" fill="#1F4073" stroke="rgba(240,217,165,0.45)" />
        <rect x="230" y="114" width="34" height="94" rx="5" fill="#1F4073" stroke="rgba(240,217,165,0.45)" />
        <rect x="294" y="114" width="34" height="94" rx="5" fill="#18345E" stroke="rgba(240,217,165,0.45)" />

        {/* Gold Capital Bars */}
        <rect x="92" y="114" width="34" height="8" rx="2" fill="#D6AD60" />
        <rect x="156" y="114" width="34" height="8" rx="2" fill="#F0D9A5" />
        <rect x="230" y="114" width="34" height="8" rx="2" fill="#F0D9A5" />
        <rect x="294" y="114" width="34" height="8" rx="2" fill="#D6AD60" />

        {/* Foundation Step */}
        <rect x="54" y="210" width="312" height="14" rx="5" fill="#D6AD60" />
        <circle cx="210" cy="68" r="10" fill="#D6AD60" fillOpacity="0.25" stroke="#F0D9A5" strokeWidth="1.5" />
        <circle cx="210" cy="68" r="4" fill="#F0D9A5" />
      </svg>
      <div className="mt-5 grid grid-cols-2 gap-3 text-xs text-slate-200 relative z-10">
        <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
          <p className="text-gold-light font-semibold">Consultancy Model</p>
          <p className="text-slate-300 mt-0.5">Guidance &amp; file readiness</p>
        </div>
        <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5">
          <p className="text-gold-light font-semibold">Ethical Standard</p>
          <p className="text-slate-300 mt-0.5">No false promises</p>
        </div>
      </div>
    </div>
  );
}
