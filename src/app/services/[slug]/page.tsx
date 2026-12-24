import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldAlert,
  Users,
  Sparkles,
} from "lucide-react";
import { LOAN_SERVICES, getServiceBySlug } from "@/data/services";
import { COMPANY_INFO } from "@/data/company";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EducationLoanSections } from "@/components/EducationLoanSections";
import { GovernmentLoanSections } from "@/components/GovernmentLoanSections";
import { EmiCalculatorSection } from "@/components/sections/EmiCalculatorSection";
import { EnquiryFormSection } from "@/components/sections/EnquiryFormSection";

export function generateStaticParams() {
  return LOAN_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Loan Service Not Found" };
  }
  return {
    title: `${service.title} Consultancy`,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const mappedFormType = service.title;
  const isEducationLoan = service.slug === "education-loan";
  const isGovernmentLoan = service.slug === "government-loan";
  const heroHeading = isGovernmentLoan
    ? "Gujarat Government 4% Loan"
    : service.title;

  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      {/* Light Glass Hero Banner */}
      <section className="bg-transparent text-navy-primary py-12 sm:py-16 relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/70 backdrop-blur-md px-4 py-1.5 text-xs sm:text-sm font-semibold text-navy-primary hover:border-gold hover:bg-white transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-[#9E7424]" aria-hidden="true" />
            <span>Back to All Loan Services</span>
          </Link>

          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center shadow-sm">
                  <ServiceIcon
                    icon={service.icon}
                    className="w-6 h-6 text-gold-light"
                  />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9E7424]">
                  {isGovernmentLoan
                    ? "Home / Gujarat Government 4% Loan"
                    : "Loan Consultancy Service"}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-primary">
                {heroHeading}
              </h1>
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {service.overview}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="#apply-now"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark backdrop-blur-md border border-gold/45 px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-sm"
              >
                <span>Enquire for {service.shortTitle}</span>
                <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {isEducationLoan && <EducationLoanSections />}
      {isGovernmentLoan && <GovernmentLoanSections />}

      {/* Detail Grid */}
      <section className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Who It Helps */}
          <div className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-primary flex items-center justify-center">
                <Users className="w-5 h-5 text-gold-light" aria-hidden="true" />
              </div>
              <h2 className="font-heading text-xl font-bold text-navy-primary">
                Who This Service Assists
              </h2>
            </div>
            <ul className="space-y-3">
              {service.whoItHelps.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-navy-primary"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Consultancy Support */}
          <div className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-primary flex items-center justify-center">
                <Sparkles
                  className="w-5 h-5 text-gold-light"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-heading text-xl font-bold text-navy-primary">
                How Perfect Edulink Pvt. Ltd. Supports You
              </h2>
            </div>
            <ul className="space-y-3">
              {service.consultancySupport.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-navy-primary"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Typical Use Cases */}
          <div
            className={`rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-[0_14px_38px_rgba(16,35,63,0.07)] ${
              isEducationLoan ? "lg:col-span-2" : ""
            }`}
          >
            <h2 className="font-heading text-xl font-bold text-navy-primary">
              Common Financing Purposes
            </h2>
            <div
              className={`grid grid-cols-1 gap-3 ${
                isEducationLoan ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"
              }`}
            >
              {service.typicalUseCases.map((useCase) => (
                <div
                  key={useCase}
                  className="rounded-xl bg-white/75 border border-slate-200/80 px-4 py-3 text-sm font-medium text-navy-primary"
                >
                  {useCase}
                </div>
              ))}
            </div>
          </div>

          {/* Indicative Document Checklist (other categories; Education Loan uses interactive buttons above) */}
          {!isEducationLoan && (
            <div className="rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 space-y-4 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-navy-primary/5 border border-navy-primary/15 flex items-center justify-center">
                  <FileText
                    className="w-5 h-5 text-navy-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h2 className="font-heading text-xl font-bold text-navy-primary">
                    Indicative Document Checklist
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Actual document requests vary by lender policy
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5 text-sm text-ink-muted">
                {service.indicativeDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Disclaimer Box */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="rounded-2xl border border-gold/45 bg-navy-primary/92 backdrop-blur-xl text-white p-5 flex items-start gap-3 shadow-sm">
            <ShieldAlert
              className="w-5 h-5 text-gold-light shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {COMPANY_INFO.disclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* Pre-configured EMI Calculator for this category */}
      <section className="bg-transparent border-t border-navy-primary/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
            Indicative Estimator
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-primary mt-2">
            Estimate {service.title} EMI
          </h2>
        </div>
        <EmiCalculatorSection
          initialAmount={service.defaultCalculatorAmount}
          initialRate={service.defaultCalculatorRate}
          initialTenureYears={service.defaultCalculatorTenureYears}
          compact
        />
      </section>

      {/* Pre-selected Enquiry Form */}
      <EnquiryFormSection defaultLoanType={mappedFormType} />
    </div>
  );
}
