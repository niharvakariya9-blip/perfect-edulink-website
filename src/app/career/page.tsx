import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  GraduationCap,
  HeartHandshake,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Explore upcoming career opportunities and team roles at Perfect Edulink Pvt. Ltd. across our Surat Head Office and Ahmedabad Branch.",
};

const CAREER_HIGHLIGHTS = [
  {
    title: "Structured Financial Learning",
    description:
      "Gain practical exposure to education, home, mortgage, and agriculture loan consultancy workflows and documentation standards.",
    icon: GraduationCap,
  },
  {
    title: "Client-First Culture",
    description:
      "Work in an ethical, transparent environment focused on guiding students and families with genuine clarity.",
    icon: HeartHandshake,
  },
  {
    title: "Surat & Ahmedabad Offices",
    description:
      "Opportunities across our Surat Head Office (Varachha Main Rd) and Ahmedabad Branch (C.G. Road / Panchwati).",
    icon: Building2,
  },
];

export default function CareerPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      {/* Page Hero */}
      <section className="bg-transparent text-navy-primary py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5 rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              <span className="h-px w-6 bg-gold" aria-hidden="true" />
              <span>Careers at Perfect Edulink</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-navy-primary">
              Grow Your Career With{" "}
              <span className="text-[#9E7424]">Perfect Edulink Pvt. Ltd.</span>
            </h1>
            <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
              We are building a dedicated consultancy team focused on honest
              guidance, organized documentation assistance, and responsive
              support across India.
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CAREER_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 space-y-3 shadow-[0_12px_32px_rgba(16,35,63,0.06)] hover:border-gold/70 hover:bg-white/80 transition-colors"
                >
                  <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center">
                    <Icon
                      className="w-6 h-6 text-gold-light"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-navy-primary">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Openings Placeholder (Ready for upcoming role details) */}
      <section className="py-14 sm:py-20 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Positions</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary">
              Current &amp; Upcoming Openings
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              Specific role descriptions, qualifications, and department openings
              will be listed here shortly.
            </p>
          </div>

          <div className="rounded-3xl border border-gold/45 bg-white/75 backdrop-blur-xl p-7 sm:p-10 shadow-[0_18px_45px_rgba(16,35,63,0.08)] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-navy-primary/5 border border-navy-primary/15 flex items-center justify-center shrink-0">
                  <Sparkles
                    className="w-6 h-6 text-[#9E7424]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold text-navy-primary">
                    Job Openings Coming Soon
                  </h3>
                  <p className="text-sm text-ink-muted mt-1">
                    Role details for Loan Counsellors, Documentation
                    Executives, and Branch Support teams will be updated here.
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-gold/15 border border-gold/45 px-3 py-1 text-xs font-semibold text-[#9E7424] shrink-0">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Updates Pending</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
              <div className="rounded-2xl border border-slate-200/85 bg-surface-bg/70 p-5 space-y-2">
                <p className="font-heading font-bold text-navy-primary">
                  Share Your Interest / Resume
                </p>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                  Interested candidates for Surat HQ or Ahmedabad Branch can
                  reach our office channels directly with their CV.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/85 bg-surface-bg/70 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-navy-primary">
                  <Mail
                    className="w-4 h-4 text-[#9E7424] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={COMPANY_INFO.contact.emailHref}
                    className="font-semibold text-xs sm:text-sm break-all hover:text-[#9E7424] transition-colors"
                  >
                    {COMPANY_INFO.contact.emailDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-navy-primary">
                  <Phone
                    className="w-4 h-4 text-[#9E7424] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={COMPANY_INFO.branches[0].phoneHref}
                    className="font-semibold text-xs sm:text-sm hover:text-[#9E7424] transition-colors"
                  >
                    {COMPANY_INFO.branches[0].phoneDisplay} (Surat HQ)
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${COMPANY_INFO.contact.emailDisplay}?subject=${encodeURIComponent(
                  "Career Application — Perfect Edulink Pvt. Ltd."
                )}`}
                className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark px-5 py-3 text-sm font-semibold text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-light" aria-hidden="true" />
                <span>Email Your Resume</span>
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/85 bg-white px-5 py-3 text-sm font-semibold text-navy-primary hover:border-gold transition-colors"
              >
                <span>About Our Company</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
