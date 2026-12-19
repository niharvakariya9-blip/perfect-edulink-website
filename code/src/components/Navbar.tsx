"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BankTickerBar } from "./BankTickerBar";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Achievements", href: "/achievements" },
  { label: "EMI Calculator", href: "/#emi-calculator" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  const setMobileOpen = (next: boolean) => {
    setOpenPathname(next ? pathname : null);
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useLightText = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-150 ${
        mobileOpen
          ? "bg-white border-b border-slate-200 shadow-[0_4px_24px_rgba(9,23,43,0.06)]"
          : useLightText
          ? "bg-navy-dark/20 backdrop-blur-md border-b border-white/15"
          : "bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_24px_rgba(9,23,43,0.06)]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Left: Company Logo */}
          <BrandLogo variant={useLightText ? "light" : "dark"} />

          {/* Center: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/about"
                  ? pathname === "/about"
                  : item.href === "/achievements"
                  ? pathname === "/achievements"
                  : false;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors duration-200 py-1 group ${
                    useLightText
                      ? isActive
                        ? "text-gold-light"
                        : "text-slate-200 hover:text-white"
                      : isActive
                      ? "text-navy-primary font-semibold"
                      : "text-ink hover:text-navy-primary"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-0.5 h-0.5 bg-gold transition-all duration-200 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Apply Now CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#apply-now"
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gold/80 hover:bg-gold/95 backdrop-blur-md border border-gold-light/60 px-5 py-2.5 text-sm font-semibold text-navy-dark shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border transition-colors ${
                useLightText
                  ? "border-white/20 text-white hover:bg-white/10"
                  : "border-slate-200 text-navy-primary hover:bg-slate-100"
              }`}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Live Scrolling Banks Ticker Bar — visible at top, hides smoothly on scroll */}
      <div
        className={`overflow-hidden transition-all duration-200 ${
          scrolled || mobileOpen
            ? "max-h-0 opacity-0 pointer-events-none"
            : "max-h-10 opacity-100"
        }`}
      >
        <BankTickerBar />
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden overflow-hidden bg-white border-t border-slate-200 shadow-lg"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-3 rounded-xl text-base font-medium text-ink hover:bg-surface hover:text-navy-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-3 rounded-xl text-base font-medium text-ink hover:bg-surface hover:text-navy-primary transition-colors"
              >
                All Loan Services
              </Link>
              <div className="pt-3 mt-2 border-t border-slate-100">
                <Link
                  href="/#apply-now"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary px-5 py-3 text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 text-gold" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
