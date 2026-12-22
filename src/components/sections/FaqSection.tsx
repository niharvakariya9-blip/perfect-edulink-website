"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/siteContent";
import { SectionHeading } from "@/components/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Clear Answers Before You Apply"
          subtitle="Understand how loan consultancy works, what documents may be needed, and how final lending decisions are made."
          theme="light"
        />

        <div id="faq-heading" className="mt-10 space-y-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border backdrop-blur-xl transition-colors duration-200 ${
                  isOpen
                    ? "bg-white/80 border-gold/70 shadow-[0_12px_30px_rgba(16,35,63,0.08)]"
                    : "bg-white/65 border-white/80 hover:border-gold/50 hover:bg-white/75"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-2xl cursor-pointer"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-navy-primary">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#9E7424] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-2 text-sm sm:text-base leading-relaxed text-ink-muted border-t border-slate-200/70">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
