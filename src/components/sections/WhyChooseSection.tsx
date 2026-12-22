"use client";

import { motion } from "framer-motion";
import {
  Compass,
  FileCheck,
  LayoutGrid,
  MessageSquare,
  HeartHandshake,
  ClipboardCheck,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/siteContent";
import { SectionHeading } from "@/components/SectionHeading";
import type { WhyChooseItem } from "@/types";

function BenefitIcon({ name }: { name: WhyChooseItem["iconName"] }) {
  const cls = "w-6 h-6 text-gold";
  switch (name) {
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "fileCheck":
      return <FileCheck className={cls} aria-hidden="true" />;
    case "grid":
      return <LayoutGrid className={cls} aria-hidden="true" />;
    case "messageSquare":
      return <MessageSquare className={cls} aria-hidden="true" />;
    case "heartHandshake":
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case "clipboardCheck":
      return <ClipboardCheck className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-heading"
      className="py-16 sm:py-24 bg-transparent border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Choose Perfect Edulink Pvt. Ltd."
          subtitle="Built around clarity, organized paperwork, and respectful customer support—so you can make informed borrowing decisions."
          theme="dark"
        />

        <div
          id="why-choose-heading"
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-2xl bg-white/[0.07] backdrop-blur-xl border border-white/15 p-6 sm:p-7 shadow-[0_12px_34px_rgba(0,0,0,0.22)] hover:border-gold/55 hover:bg-white/[0.11] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-gold/30 flex items-center justify-center mb-5 shadow-sm">
                <BenefitIcon name={item.iconName} />
              </div>
              <h3 className="font-heading text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
