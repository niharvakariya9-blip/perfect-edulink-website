import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LOAN_SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Loan Services",
  description:
    "Explore our loan consultancy categories at Perfect Edulink Pvt. Ltd.: Education Loan, Home Loan, Mortgage Loan, Agriculture Loan, and Government Loan (4%).",
};

export default function ServicesOverviewPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      <section className="bg-transparent text-navy-primary py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <div className="max-w-3xl space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
                Our Services
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-primary">
                Comprehensive Loan Consultancy Solutions
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                Select a category below to review consultancy support, indicative
                document checklists, and category-specific EMI estimates.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LOAN_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="group rounded-2xl bg-white/65 backdrop-blur-xl border border-white/80 p-6 sm:p-7 flex flex-col justify-between shadow-[0_14px_38px_rgba(16,35,63,0.07)] hover:border-gold hover:bg-white/80 transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center mb-5 shadow-sm">
                    <ServiceIcon
                      icon={service.icon}
                      className="w-6 h-6 text-gold-light"
                    />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-navy-primary">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-[#9E7424] uppercase tracking-wider">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                  <Link
                    href="/#apply-now"
                    className="inline-flex items-center justify-center rounded-lg bg-navy-primary hover:bg-navy-dark px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors"
                  >
                    Apply Now
                  </Link>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary hover:text-[#9E7424] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
