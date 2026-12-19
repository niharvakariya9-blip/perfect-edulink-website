import { Landmark } from "lucide-react";
import { BANK_TICKER_ITEMS } from "@/data/siteContent";

export function BankTickerBar() {
  return (
    <div
      aria-label="Indicative Indian Banks and NBFCs ticker"
      title="Indicative banking & NBFC landscape for loan consultancy (not official partnerships)"
      className="w-full h-10 bg-navy-dark/45 backdrop-blur-md border-t border-white/15 border-b border-gold/30 flex items-center overflow-hidden"
    >
      {/* Fixed Left Label */}
      <div className="shrink-0 h-full px-3 sm:px-4 bg-navy-primary/65 backdrop-blur-md border-r border-gold/30 flex items-center gap-2 z-10">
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
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium text-slate-100 whitespace-nowrap hover:border-gold hover:text-gold-light transition-colors"
            >
              <Landmark className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{bank.name}</span>
            </span>
          ))}

          {/* Duplicate set for seamless infinite loop */}
          {BANK_TICKER_ITEMS.map((bank) => (
            <span
              key={`bank-b-${bank.name}`}
              aria-hidden="true"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-3 py-1 text-xs font-medium text-slate-100 whitespace-nowrap hover:border-gold hover:text-gold-light transition-colors"
            >
              <Landmark className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{bank.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
