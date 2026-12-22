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
      className="scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Loan Solutions"
          title="Consultancy Across Focused Loan Categories"
          subtitle="Explore structured guidance and documentation assistance across Education, Home, Mortgage, and Agriculture Loan solutions."
          theme="dark"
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
              className="group relative flex flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-6 shadow-[0_12px_34px_rgba(0,0,0,0.24)] hover:shadow-[0_18px_44px_rgba(0,0,0,0.36)] hover:border-gold/60 hover:bg-white/[0.11] transition-all duration-300"
            >
              <div>
                {/* Icon Badge */}
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-gold/30 group-hover:bg-gold/20 group-hover:border-gold flex items-center justify-center transition-colors duration-300 mb-5">
                  <ServiceIcon
                    icon={service.icon}
                    className="w-6 h-6 text-gold-light transition-colors duration-300"
                  />
                </div>

                <h3 className="font-heading text-lg font-bold text-white group-hover:text-gold-light transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {service.shortDescription}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-light group-hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
                >
                  <span>Learn More</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <span className="text-[11px] font-medium text-slate-400">
                  Consultancy
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm text-slate-300 max-w-3xl mx-auto">
          Note: Loan eligibility, interest rates, processing charges, and final
          sanction decisions are governed solely by the respective bank or
          financial institution.
        </p>
      </div>
    </section>
  );
}
