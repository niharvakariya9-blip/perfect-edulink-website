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
      className="scroll-mt-28 py-16 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Loan Solutions"
          title="Consultancy Across Focused Loan Categories"
          subtitle="Explore structured guidance and documentation assistance across Education, Home, Mortgage, and Agriculture Loan solutions."
        />

        <div
          id="services-heading"
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {LOAN_SERVICES.map((service, index) => (
            <motion.article
              key={service.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_4px_20px_rgba(16,35,63,0.04)] hover:shadow-[0_14px_34px_rgba(16,35,63,0.09)] hover:border-gold/60 transition-all duration-300"
            >
              <div>
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-navy-primary/5 border border-navy-primary/10 group-hover:bg-navy-primary group-hover:border-navy-primary flex items-center justify-center transition-colors duration-300 mb-5">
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

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-primary group-hover:text-gold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <span className="text-[11px] font-medium text-ink-muted">
                  Consultancy
                </span>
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
