"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  GraduationCap,
  Landmark,
  Minus,
  Plus,
  Percent,
  Clock,
  CalendarClock,
  ShieldCheck,
} from "lucide-react";

const ROI_HIGHLIGHTS = [
  {
    title: "Low-Interest Burden",
    description:
      "The interest rate is just 4% per annum, making the loan extremely affordable. This helps reduce the overall repayment amount and makes EMIs manageable.",
    icon: Percent,
  },
  {
    title: "Moratorium Options",
    description:
      "Some schemes offer a moratorium period where no repayment is required for a fixed time. This helps borrowers focus on studies before starting repayment.",
    icon: Clock,
  },
  {
    title: "Flexible Repayment Terms",
    description:
      "Some government loan schemes offer grace periods or delayed EMIs. Borrowers get enough time to become financially stable before repaying.",
    icon: CalendarClock,
  },
];

const FUNDAMENTALS_LIST = [
  "This scheme is for resident of Gujarat territory only (must have ration card of Gujarat Government)",
  "Education Loan up to ₹15 lakh",
  "Also available for undergraduate course",
  "Moratorium Period: Study Period + 1 year",
  "Simple interest (No interest on unpaid interest amount)",
  "Loan offered by direct Gujarat government authorities",
  "Loan amount can be received only after VISA approval",
  "To study in any country (including India, Russia, Europe countries)",
];

const BASIC_REQUIREMENTS_LIST = [
  "Minimum 60% and above in HSC or diploma",
  "Educational gap is not acceptable more than 5 years",
  "Family income is not more than ₹6 lakh",
  "Property compulsory, any sale deed or 7-12",
];

interface BenefitItem {
  id: string;
  title: string;
  detail: string;
  highlighted?: boolean;
}

const SCHEME_BENEFITS: BenefitItem[] = [
  {
    id: "low-interest",
    title: "Low Interest Rate",
    detail:
      "Subsidized 4% per annum simple interest rate helps keep overall borrowing costs significantly lower than standard education credit.",
  },
  {
    id: "career-growth",
    title: "Boosts Career and Business Growth",
    detail:
      "Supports undergraduate and higher studies in India, Russia, Europe, and worldwide destinations so students can pursue global qualifications.",
  },
  {
    id: "financial-relief",
    title: "Financial Relief",
    detail:
      "Designed for families with annual income up to ₹6 lakh, easing upfront tuition pressure through Study Period + 1 year moratorium support.",
  },
  {
    id: "easy-eligibility",
    title: "Easy Eligibility",
    detail:
      "Straightforward criteria: Gujarat residency with ration card, 60%+ in HSC/diploma, up to 5 years academic gap, and qualifying collateral security.",
    highlighted: true,
  },
  {
    id: "long-tenure",
    title: "Long Repayment Tenure",
    detail:
      "Repayment starts after completion of the course plus a 1-year grace period, giving graduates breathing room before EMIs begin.",
  },
];

export function GovernmentLoanSections() {
  const [activeBenefitId, setActiveBenefitId] = useState<string>(
    "easy-eligibility"
  );

  return (
    <div className="space-y-0">
      {/* 1. What is Gujarat Government 4% Education Loan? */}
      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/75 backdrop-blur-xl border border-white/90 p-6 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Visual Card: Gujarat Government 4% Loan */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-gradient-to-br from-[#e7ecf3] via-[#f4f6fa] to-[#dce4ef] border border-slate-200/90 p-6 sm:p-8 shadow-inner overflow-hidden">
                <div
                  className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-gold/20 blur-2xl pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-5">
                  <div className="space-y-2 text-center sm:text-left lg:text-center xl:text-left">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-primary text-gold-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
                      <Landmark className="w-3.5 h-3.5" aria-hidden="true" />
                      Subsidized Scheme
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary leading-tight">
                      Gujarat Government 4% Loan
                    </h2>
                    <p className="text-xs text-ink-muted font-medium">
                      Up to ₹15 Lakh · Simple Interest 4% p.a.
                    </p>
                  </div>

                  {/* Stylized Coin Growth & Graduation Motif */}
                  <div className="shrink-0 w-44 sm:w-48">
                    <svg
                      viewBox="0 0 210 150"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      aria-label="Gujarat Government 4% Education Loan financial steps illustration"
                      className="w-full h-auto"
                    >
                      <line
                        x1="12"
                        y1="136"
                        x2="198"
                        y2="136"
                        stroke="#9E7424"
                        strokeOpacity="0.45"
                        strokeWidth="2"
                      />
                      <rect x="22" y="122" width="22" height="14" rx="3" fill="#18345E" />
                      <rect x="50" y="108" width="22" height="28" rx="3" fill="#1F4073" />
                      <rect x="78" y="92" width="22" height="44" rx="3" fill="#10233F" />
                      <rect x="106" y="72" width="22" height="64" rx="3" fill="#D6AD60" />

                      {/* Jar with cap */}
                      <rect
                        x="138"
                        y="46"
                        width="48"
                        height="90"
                        rx="12"
                        fill="#FFFFFF"
                        fillOpacity="0.88"
                        stroke="#10233F"
                        strokeWidth="2"
                      />
                      <rect
                        x="146"
                        y="64"
                        width="32"
                        height="64"
                        rx="6"
                        fill="#D6AD60"
                        fillOpacity="0.32"
                      />
                      <path
                        d="M126 38L162 22L198 38L162 52L126 38Z"
                        fill="#10233F"
                        stroke="#D6AD60"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="186"
                        y1="40"
                        x2="186"
                        y2="68"
                        stroke="#9E7424"
                        strokeWidth="2.2"
                      />
                      <circle cx="186" cy="70" r="3.5" fill="#9E7424" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Explanatory Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7424]">
                <GraduationCap className="w-4 h-4" aria-hidden="true" />
                <span>Scheme Overview</span>
              </div>

              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary leading-snug">
                What is Gujarat Government 4% Education Loan?
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                The Gujarat Government 4% Education Loan is a financial
                assistance scheme provided by the Gujarat Government to help
                students from economically weaker sections to pursue higher
                education in India and abroad. Sanctioned amount and eligibility
                can vary based on official scheme rules and the applicant&apos;s
                verified profile.
              </p>

              <div className="space-y-3 pt-1">
                <div className="rounded-xl bg-navy-primary/[0.04] border border-slate-200/80 p-4">
                  <p className="text-sm text-navy-primary leading-relaxed">
                    <strong className="font-bold text-navy-primary">
                      Purpose &ndash;{" "}
                    </strong>
                    To provide affordable education loans at a subsidized interest
                    rate of 4% per annum to students for pursuing higher
                    education in India or abroad.
                  </p>
                </div>

                <div className="rounded-xl bg-gold/10 border border-gold/40 p-4">
                  <p className="text-sm text-navy-primary leading-relaxed">
                    <strong className="font-bold text-navy-primary">
                      Collateral Requirement &ndash;{" "}
                    </strong>
                    Under this scheme, the applicant must provide property as
                    collateral with a minimum valuation of ₹22.50 lakh.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Education Loans with ROI just 4% To Study Abroad + Fundamentals & Basic Requirements */}
      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary">
              Education Loans with ROI just 4% To Study Abroad
            </h2>
            <p className="mt-2 text-sm sm:text-base text-ink-muted">
              Key interest, moratorium, and repayment highlights of the Gujarat
              Government 4% scheme.
            </p>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-6">
              {ROI_HIGHLIGHTS.map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35 }}
                    className="rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 p-6 sm:p-7 text-center shadow-[0_12px_32px_rgba(16,35,63,0.06)] hover:border-gold/70 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-navy-primary text-gold-light flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy-primary">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Two-Column Breakdown: Fundamentals & Basic requirements */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 p-6 sm:p-8 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-navy-primary mb-5">
                Fundamentals of Loan Scheme
              </h3>
              <ul className="space-y-3">
                {FUNDAMENTALS_LIST.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm sm:text-base text-navy-primary"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-ink-muted">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 p-6 sm:p-8 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-navy-primary mb-5">
                Basic requirements
              </h3>
              <ul className="space-y-3">
                {BASIC_REQUIREMENTS_LIST.map((req) => (
                  <li
                    key={req}
                    className="flex items-start gap-3 text-sm sm:text-base text-navy-primary"
                  >
                    <ShieldCheck
                      className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-ink-muted">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Benefits of Gujarat Government 4% Education Loan */}
      <section className="py-12 sm:py-16 bg-navy-dark text-white relative overflow-hidden">
        <div
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-gold/10 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Key Advantages
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Benefits of Gujarat Government 4% Education Loan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SCHEME_BENEFITS.map((benefit) => {
              const isOpen = activeBenefitId === benefit.id;
              const isGoldCard = benefit.highlighted || isOpen;

              return (
                <div
                  key={benefit.id}
                  className={`rounded-xl border transition-all duration-200 ${
                    isGoldCard
                      ? "bg-[#F3C64F] border-[#F3C64F] text-navy-dark shadow-md"
                      : "bg-white border-white/90 text-navy-primary hover:border-gold"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setActiveBenefitId((prev) =>
                        prev === benefit.id ? "" : benefit.id
                      )
                    }
                    className="w-full px-5 py-4 flex items-center gap-3.5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-xl"
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isGoldCard
                          ? "bg-white text-navy-dark"
                          : "bg-navy-primary text-white"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="font-heading text-sm sm:text-base font-bold">
                      {benefit.title}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className={`px-5 pb-4 pl-14 text-xs sm:text-sm leading-relaxed ${
                        isGoldCard ? "text-navy-dark/90" : "text-ink-muted"
                      }`}
                    >
                      {benefit.detail}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
