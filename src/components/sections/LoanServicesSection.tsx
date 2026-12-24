"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LOAN_SERVICES } from "@/data/services";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";

export function LoanServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Loan Solutions"
          title="Consultancy Across Focused Loan Categories"
          subtitle="Explore structured guidance and documentation assistance across Education, Home, Mortgage, Agriculture, and Government Loan (4%) solutions."
          theme="light"
        />

        <div
          id="services-heading"
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          {LOAN_SERVICES.map((service, index) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="group relative w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex flex-col justify-between rounded-2xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 shadow-[0_12px_34px_rgba(16,35,63,0.06)] hover:shadow-[0_18px_42px_rgba(16,35,63,0.12)] hover:border-gold/70 hover:bg-white/80 transition-all duration-300"
            >
              <div>
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-navy-primary/5 border border-navy-primary/15 group-hover:bg-navy-primary group-hover:border-navy-primary flex items-center justify-center transition-colors duration-300 mb-5">
                  <ServiceIcon
                    icon={service.icon}
                    className="w-6 h-6 text-navy-primary group-hover:text-gold-light transition-colors duration-300"
                  />
                </div>

                <h3 className="font-heading text-lg font-bold text-navy-primary group-hover:text-navy-dark">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-3">
                <Link
                  href="/#apply-now"
                  className="inline-flex items-center justify-center rounded-lg bg-navy-primary hover:bg-navy-dark px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  Apply Now
                </Link>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary hover:text-[#9E7424] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm text-ink-muted max-w-3xl mx-auto">
          Note: Loan eligibility, interest rates, processing charges, and final
          sanction decisions are governed solely by the respective bank or
          financial institution.
        </p>
      </div>
    </section>
  );
}
