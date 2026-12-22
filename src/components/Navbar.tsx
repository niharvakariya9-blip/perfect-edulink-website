"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { BankTickerBar } from "./BankTickerBar";
import { ServiceIcon } from "./ServiceIcon";
import { LOAN_SERVICES } from "@/data/services";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Achievements", href: "/achievements" },
  { label: "EMI Calculator", href: "/#emi-calculator" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const openServicesMenu = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        mobileOpen
          ? "bg-navy-dark/95 backdrop-blur-xl border-b border-gold/25 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          : scrolled
          ? "bg-navy-dark/80 backdrop-blur-xl border-b border-gold/25 shadow-[0_10px_35px_rgba(0,0,0,0.4)]"
          : "bg-navy-dark/30 backdrop-blur-md border-b border-white/15"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Left: Company Logo */}
          <BrandLogo variant="light" />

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
                  : item.hasDropdown
                  ? pathname.startsWith("/services")
                  : false;

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleCloseServicesMenu}
                    onFocus={openServicesMenu}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setServicesOpen(false);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") setServicesOpen(false);
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={servicesOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesOpen(false)}
                      className={`relative inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 py-2 group ${
                        isActive || servicesOpen
                          ? "text-gold-light font-semibold"
                          : "text-slate-200 hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-gold" : "text-gold/80"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute left-0 bottom-0.5 h-0.5 bg-gold transition-all duration-200 ${
                          isActive || servicesOpen
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>

                    {/* Hover Suggestion Dropdown for All Loan Services */}
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          role="menu"
                          aria-label="Loan Services Suggestions"
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[360px] z-50"
                        >
                          <div className="rounded-2xl bg-navy-dark/92 backdrop-blur-xl border border-gold/35 shadow-[0_24px_55px_rgba(0,0,0,0.55)] p-2.5 overflow-hidden">
                            <div className="px-3 py-1.5 flex items-center justify-between border-b border-white/10 mb-1.5">
                              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                                Loan Consultancy Services
                              </span>
                              <span className="text-[10px] text-slate-400">
                                {LOAN_SERVICES.length} Categories
                              </span>
                            </div>

                            <div className="space-y-1">
                              {LOAN_SERVICES.map((service) => {
                                const isCurrentService =
                                  pathname === `/services/${service.slug}`;
                                return (
                                  <Link
                                    key={service.slug}
                                    role="menuitem"
                                    href={`/services/${service.slug}`}
                                    onClick={() => setServicesOpen(false)}
                                    className={`group/item flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-150 ${
                                      isCurrentService
                                        ? "bg-gold/20 border border-gold/45"
                                        : "border border-transparent hover:bg-white/10 hover:border-gold/30"
                                    }`}
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/15 group-hover/item:border-gold/50 group-hover/item:bg-gold/15 flex items-center justify-center shrink-0 transition-colors">
                                      <ServiceIcon
                                        icon={service.icon}
                                        className="w-4 h-4 text-gold-light"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="font-heading text-sm font-semibold text-white group-hover/item:text-gold-light transition-colors truncate">
                                        {service.title}
                                      </p>
                                      <p className="text-[11px] text-slate-300 truncate">
                                        {service.tagline}
                                      </p>
                                    </div>
                                    <ArrowRight
                                      className="w-3.5 h-3.5 text-gold/70 opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all shrink-0"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="mt-2 pt-2 border-t border-white/10">
                              <Link
                                role="menuitem"
                                href="/services"
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between rounded-xl bg-white/[0.06] hover:bg-gold/20 border border-white/10 hover:border-gold/40 px-3 py-2 text-xs font-semibold text-gold-light transition-colors"
                              >
                                <span>View All Loan Services</span>
                                <ArrowRight
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors duration-200 py-1 group ${
                    isActive
                      ? "text-gold-light font-semibold"
                      : "text-slate-200 hover:text-white"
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
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-gold/80 hover:bg-gold/95 backdrop-blur-md border border-gold-light/60 px-5 py-2.5 text-sm font-semibold text-navy-dark shadow-[0_8px_22px_rgba(214,173,96,0.25)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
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
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/25 bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-gold/50 transition-colors"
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
            className="lg:hidden overflow-hidden bg-navy-dark/95 backdrop-blur-xl border-t border-white/15 shadow-2xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1 max-h-[75vh] overflow-y-auto"
            >
              {NAV_LINKS.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileServicesOpen((prev) => !prev)
                        }
                        aria-expanded={mobileServicesOpen}
                        className="w-full px-3 py-3 rounded-xl text-base font-medium text-slate-100 hover:bg-white/10 hover:text-gold-light flex items-center justify-between transition-colors"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gold transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {mobileServicesOpen && (
                        <div className="pl-3 pr-1 pb-2 space-y-1">
                          {LOAN_SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-200 bg-white/[0.05] hover:bg-white/10 hover:text-gold-light border border-white/10 transition-colors"
                            >
                              <ServiceIcon
                                icon={service.icon}
                                className="w-4 h-4 text-gold-light shrink-0"
                              />
                              <span>{service.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-gold-light bg-gold/10 border border-gold/30 hover:bg-gold/20 transition-colors"
                          >
                            <span>All Loan Services</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 rounded-xl text-base font-medium text-slate-100 hover:bg-white/10 hover:text-gold-light transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-white/15">
                <Link
                  href="/#apply-now"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold/85 hover:bg-gold px-5 py-3 text-sm font-semibold text-navy-dark transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
