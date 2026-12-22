import { Landmark } from "lucide-react";
import { BANK_TICKER_ITEMS } from "@/data/siteContent";

export function BankTickerBar() {
  return (
    <div
      aria-label="Indicative Indian Banks and NBFCs ticker"
      title="Indicative banking & NBFC landscape for loan consultancy (not official partnerships)"
      className="w-full h-10 bg-white/60 backdrop-blur-md border-t border-slate-200/60 border-b border-gold/35 flex items-center overflow-hidden"
    >
      {/* Fixed Left Label */}
      <div className="shrink-0 h-full px-3 sm:px-4 bg-navy-primary text-gold-light border-r border-gold/30 flex items-center gap-2 z-10">
        <span className="w-2 h-2 rounded-full bg-gold animate-pulse" aria-hidden="true" />
        <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light whitespace-nowrap">
          Banks &amp; NBFCs
        </span>
      </div>

      {/* Live Scrolling Marquee Track */}
      <div className="bank-marquee-wrapper relative flex-1 overflow-hidden">
        <div className="bank-marquee-track items-center gap-3 py-1">
          {BANK_TICKER_ITEMS.map((bank) => (
            <span
              key={`bank-a-${bank.name}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 backdrop-blur-sm px-3 py-1 text-xs font-medium text-navy-primary whitespace-nowrap hover:border-gold transition-colors shadow-[0_2px_8px_rgba(16,35,63,0.04)]"
            >
              <Landmark className="w-3.5 h-3.5 text-[#9E7424] shrink-0" aria-hidden="true" />
              <span>{bank.name}</span>
            </span>
          ))}

          {/* Duplicate set for seamless infinite loop */}
          {BANK_TICKER_ITEMS.map((bank) => (
            <span
              key={`bank-b-${bank.name}`}
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 backdrop-blur-sm px-3 py-1 text-xs font-medium text-navy-primary whitespace-nowrap hover:border-gold transition-colors shadow-[0_2px_8px_rgba(16,35,63,0.04)]"
            >
              <Landmark className="w-3.5 h-3.5 text-[#9E7424] shrink-0" aria-hidden="true" />
              <span>{bank.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
