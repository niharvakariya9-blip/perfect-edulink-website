"use client";

import { motion } from "framer-motion";
import { UserCheck, Landmark, FileCheck2, Handshake } from "lucide-react";
import { PROCESS_STEPS } from "@/data/siteContent";
import type { ProcessStep } from "@/types";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const cls =
    "w-6 h-6 text-navy-primary group-hover:text-gold-light transition-colors duration-300";
  switch (name) {
    case "userCheck":
      return <UserCheck className={cls} aria-hidden="true" />;
    case "landmark":
      return <Landmark className={cls} aria-hidden="true" />;
    case "fileCheck":
      return <FileCheck2 className={cls} aria-hidden="true" />;
    case "handshake":
      return <Handshake className={cls} aria-hidden="true" />;
  }
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-28 py-16 sm:py-24 bg-transparent text-navy-primary relative overflow-hidden border-t border-navy-primary/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading with Flanking Gold Lines (matching reference visual) */}
        <div className="text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424] mb-2.5">
            How It Works
          </span>

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
            <h2
              id="how-it-works-heading"
              className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-navy-primary"
            >
              Education Loan Support, Step by Step
            </h2>
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 4 Step Frosted Light Glass Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {PROCESS_STEPS.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 px-6 pt-9 pb-7 text-center shadow-[0_12px_32px_rgba(16,35,63,0.07)] hover:border-gold/70 hover:bg-white/90 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
            >
              {/* Top-Left Numbered Navy Circle Badge */}
              <span className="absolute top-4 left-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-navy-primary text-white font-heading font-bold text-xs sm:text-sm flex items-center justify-center shadow-sm group-hover:bg-navy-dark transition-colors">
                {item.step}
              </span>

              {/* Centered Icon matching standard card icon dimensions */}
              <div className="w-12 h-12 rounded-xl bg-navy-primary/5 border border-navy-primary/15 group-hover:bg-navy-primary group-hover:border-navy-primary flex items-center justify-center mb-4 transition-colors duration-300">
                <StepIcon name={item.iconName} />
              </div>

              <h3 className="font-heading text-base sm:text-lg font-bold text-navy-primary leading-snug">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-ink-muted max-w-[230px]">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
