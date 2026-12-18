import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LOAN_SERVICES } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

export const metadata: Metadata = {
  title: "Loan Services",
  description:
    "Explore our loan consultancy categories at Perfect Edulink Pvt. Ltd.: Education Loan, Home Loan, Mortgage Loan, and Agriculture Loan.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="pt-26 sm:pt-28">
      <section className="bg-navy-dark text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Our Services
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Comprehensive Loan Consultancy Solutions
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Select a category below to review consultancy support, indicative
              document checklists, and category-specific EMI estimates.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LOAN_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-gold/60 transition-colors"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center mb-5">
                    <ServiceIcon
                      icon={service.icon}
                      className="w-6 h-6 text-gold-light"
                    />
                  </div>
                  <h2 className="font-heading text-xl font-bold text-navy-primary">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-gold uppercase tracking-wider">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary hover:text-gold transition-colors"
                  >
                    <span>Explore Details</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/#apply-now"
                    className="text-xs font-semibold text-ink-muted hover:text-navy-primary"
                  >
                    Enquire &rarr;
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
