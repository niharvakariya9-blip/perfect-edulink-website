import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Target,
  CheckCircle2,
  FileText,
  Users,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { withBasePath } from "@/lib/basePath";
import { AboutAdvisoryIllustration } from "@/components/FinancialIllustrations";
import { FaqSection } from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Perfect Edulink Pvt. Ltd., our mission, vision, core values, and transparent approach to loan consultancy and application assistance.",
};

const CORE_VALUES = [
  {
    title: "Transparency First",
    description:
      "We communicate clearly about how loan evaluations work, never making false promises of guaranteed approvals or predetermined interest rates.",
    icon: ShieldCheck,
  },
  {
    title: "Client-Centric Guidance",
    description:
      "Every borrower has distinct financial priorities. Our consultations focus on your practical repayment comfort and long-term stability.",
    icon: HeartHandshake,
  },
  {
    title: "Preparedness & Precision",
    description:
      "Well-organized documentation reduces avoidable delays. We guide applicants through structured checklists before formal submission.",
    icon: FileText,
  },
  {
    title: "Respect & Privacy",
    description:
      "We respect client confidentiality and explicitly advise against sharing sensitive KYC or banking credentials on initial enquiry forms.",
    icon: Compass,
  },
];

const DIRECTORS = [
  {
    name: "Mitul Dhameliya",
    role: "Director",
    image: withBasePath("/directors/mitul-dhameliya.jpg"),
  },
  {
    name: "Bhavik Vekariya",
    role: "Director",
    image: withBasePath("/directors/bhavik-vekariya.jpg"),
  },
  {
    name: "Safina Siddiqui",
    role: "Director",
    image: withBasePath("/directors/safina-siddiqui.jpg"),
  },
];

const APPROACH_STEPS = [
  {
    title: "Listening Before Recommending",
    detail:
      "We begin by understanding your financing objective, preferred tenure, and income profile—whether salaried, professional, or business-led.",
  },
  {
    title: "Demystifying Loan Categories",
    detail:
      "We help clarify differences across Education Loan, Home Loan, Mortgage Loan, and Agriculture Loan options.",
  },
  {
    title: "Structured File Readiness",
    detail:
      "Our team assists in organizing standard income, banking, and purpose-related records so your submission is coherent and complete.",
  },
  {
    title: "Consistent Application Follow-Up",
    detail:
      "Once an application is submitted, we stay responsive with status follow-ups while the lender performs independent verification and credit review.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      {/* Light Glass Page Header */}
      <section className="bg-transparent text-navy-primary py-14 sm:py-20 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5 rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span>About Perfect Edulink Pvt. Ltd.</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-navy-primary">
              Simplifying Loan Decisions Through{" "}
              <span className="text-[#9E7424]">Honest Guidance.</span>
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              {COMPANY_INFO.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction & Visual */}
      <section className="py-12 sm:py-20 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-6 sm:p-8 shadow-[0_14px_40px_rgba(16,35,63,0.07)]">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-primary">
              Who We Are
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              <strong className="text-navy-primary">Perfect Edulink Pvt. Ltd.</strong>{" "}
              is a loan consultancy and application assistance firm focused on
              helping individuals, families, students, and enterprises navigate
              credit options with clarity. Rather than acting as a bank, NBFC,
              or direct lender, we serve as an informed guide—helping applicants
              prepare structured enquiries and organized documentation.
            </p>
            <p className="text-base leading-relaxed text-ink-muted">
              Understanding lending policies, tenure trade-offs, and paperwork
              expectations can be time-consuming. Our consultancy bridges that
              gap with transparent explanations and responsive support.
            </p>

            {/* Editable Corporate Placeholders Box */}
            <div className="rounded-2xl border border-gold/45 bg-white/75 backdrop-blur-md p-5 space-y-2.5 text-xs sm:text-sm">
              <p className="font-heading font-bold text-[#9E7424] uppercase tracking-wider text-xs">
                Corporate Details (Editable Placeholders)
              </p>
              <p className="text-ink-muted">
                <strong className="text-navy-primary">Incorporation:</strong>{" "}
                {COMPANY_INFO.aboutPlaceholders.foundedYearNote}
              </p>
              <p className="text-ink-muted">
                <strong className="text-navy-primary">Registration:</strong>{" "}
                {COMPANY_INFO.aboutPlaceholders.cinOrRegistrationNote}
              </p>
              <p className="text-ink-muted">
                <strong className="text-navy-primary">Office Branches:</strong>{" "}
                {COMPANY_INFO.aboutPlaceholders.serviceCoverageNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <AboutAdvisoryIllustration />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 sm:py-20 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-8 shadow-[0_14px_40px_rgba(16,35,63,0.07)]">
            <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center mb-5">
              <Target className="w-6 h-6 text-gold-light" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy-primary">
              Our Mission
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              To make loan discovery, EMI planning, and application preparation
              clear, organized, and stress-free for every client—combining
              personalized guidance with transparent communication at every
              stage.
            </p>
          </div>

          <div className="rounded-3xl bg-navy-primary/92 backdrop-blur-xl text-white border border-gold/35 p-8 shadow-[0_14px_40px_rgba(16,35,63,0.14)]">
            <div className="w-12 h-12 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center mb-5">
              <Eye className="w-6 h-6 text-gold-light" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Our Vision
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              To be recognized as a trusted, customer-focused financial
              consultancy partner where borrowers receive honest insights,
              dependable documentation assistance, and respectful service
              without exaggerated claims.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Our Principles
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-primary mt-2">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 space-y-3 shadow-[0_12px_32px_rgba(16,35,63,0.06)] hover:border-gold/70 hover:bg-white/80 transition-colors"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy-primary flex items-center justify-center">
                    <Icon className="w-5 h-5 text-gold-light" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    {val.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership / Directors (right after Our Core Values) */}
      <section
        aria-labelledby="leadership-heading"
        className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-navy-primary/15 bg-white/80 backdrop-blur-md px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7424] shadow-sm">
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Leadership</span>
            </div>
            <h2
              id="leadership-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy-primary tracking-tight"
            >
              Meet the people behind{" "}
              <span className="text-[#9E7424]">Perfect Edulink</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              Experienced directors dedicated to guiding your loan journey with
              clarity, transparency, and personal care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {DIRECTORS.map((director) => (
              <div
                key={director.name}
                className="group rounded-3xl border border-white/90 bg-white/75 backdrop-blur-xl px-6 py-9 text-center shadow-[0_14px_38px_rgba(16,35,63,0.07)] hover:border-gold/75 hover:bg-white/92 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
              >
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1.5 border border-slate-200/90 bg-white shadow-sm mb-5 overflow-hidden group-hover:border-gold/70 transition-colors">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={director.image}
                    alt={`${director.name}, ${director.role}`}
                    className="w-full h-full rounded-full object-cover object-top"
                  />
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-navy-primary">
                  {director.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {director.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach to Loan Consultancy */}
      <section className="py-16 sm:py-24 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Methodology
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-primary mt-2">
              Our Approach to Loan Consultancy
            </h2>
          </div>

          <div className="space-y-4">
            {APPROACH_STEPS.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 p-6 flex items-start gap-4 shadow-[0_12px_32px_rgba(16,35,63,0.06)]"
              >
                <div className="w-9 h-9 rounded-full bg-navy-primary text-gold-light font-heading font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-ink-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-gold/45 bg-white/75 backdrop-blur-xl text-navy-primary p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-[0_14px_38px_rgba(16,35,63,0.08)]">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9E7424]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Ready to Explore Your Options?</span>
              </div>
              <p className="text-sm text-ink-muted max-w-xl">
                Browse our four loan consultancy categories or submit an initial
                enquiry to discuss your requirements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/80 px-5 py-2.5 text-sm font-semibold text-navy-primary hover:bg-white hover:border-gold transition-colors"
              >
                <span>View Services</span>
              </Link>
              <Link
                href="/#apply-now"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <FaqSection />
    </div>
  );
}
