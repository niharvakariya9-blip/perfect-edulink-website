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
import { scrollToPageSection } from "@/lib/scrollToSection";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services", hasDropdown: true },
  { label: "Achievements", href: "/achievements" },
  { label: "EMI Calculator", href: "/#emi-calculator" },
  { label: "Career", href: "/career" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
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
          ? "bg-white/92 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_12px_36px_rgba(16,35,63,0.12)]"
          : scrolled
          ? "bg-white/78 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_8px_30px_rgba(16,35,63,0.08)]"
          : "bg-white/55 backdrop-blur-md border-b border-white/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Left: Company Logo */}
          <BrandLogo variant="dark" />

          {/* Center: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/about"
                  ? pathname === "/about"
                  : item.href === "/achievements"
                  ? pathname === "/achievements"
                  : item.href === "/career"
                  ? pathname === "/career"
                  : item.href === "/gallery"
                  ? pathname === "/gallery"
                  : item.href === "/contact"
                  ? pathname === "/contact"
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
                      onClick={(e) => {
                        setServicesOpen(false);
                        scrollToPageSection(e, "services");
                      }}
                      className={`relative inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 py-2 group ${
                        isActive || servicesOpen
                          ? "text-navy-primary font-semibold"
                          : "text-ink hover:text-navy-primary"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          servicesOpen ? "rotate-180 text-[#9E7424]" : "text-[#9E7424]"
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

                    {/* Light Glass Hover Suggestion Dropdown for All Loan Services */}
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
                          <div className="rounded-2xl bg-white/90 backdrop-blur-xl border border-white shadow-[0_24px_55px_rgba(16,35,63,0.16)] ring-1 ring-gold/30 p-2.5 overflow-hidden">
                            <div className="px-3 py-1.5 flex items-center justify-between border-b border-slate-200/80 mb-1.5">
                              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7424]">
                                Loan Consultancy Services
                              </span>
                              <span className="text-[10px] font-medium text-ink-muted">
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
                                        ? "bg-gold/20 border border-gold/50"
                                        : "border border-transparent hover:bg-navy-primary/[0.05] hover:border-gold/35"
                                    }`}
                                  >
                                    <div className="w-9 h-9 rounded-lg bg-navy-primary text-gold-light flex items-center justify-center shrink-0 shadow-sm">
                                      <ServiceIcon
                                        icon={service.icon}
                                        className="w-4 h-4 text-gold-light"
                                      />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                      <p className="font-heading text-sm font-bold text-navy-primary group-hover/item:text-[#9E7424] transition-colors truncate">
                                        {service.title}
                                      </p>
                                      <p className="text-[11px] text-ink-muted truncate">
                                        {service.tagline}
                                      </p>
                                    </div>
                                    <ArrowRight
                                      className="w-3.5 h-3.5 text-[#9E7424] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all shrink-0"
                                      aria-hidden="true"
                                    />
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="mt-2 pt-2 border-t border-slate-200/80">
                              <Link
                                role="menuitem"
                                href="/services"
                                onClick={() => setServicesOpen(false)}
                                className="flex items-center justify-between rounded-xl bg-navy-primary/5 hover:bg-gold/20 border border-slate-200/80 hover:border-gold/50 px-3 py-2 text-xs font-semibold text-navy-primary transition-colors"
                              >
                                <span>View All Loan Services</span>
                                <ArrowRight
                                  className="w-3.5 h-3.5 text-[#9E7424]"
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

              const hashId = item.href.startsWith("/#")
                ? item.href.slice(2)
                : null;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    if (hashId) scrollToPageSection(e, hashId);
                  }}
                  className={`relative text-sm font-medium transition-colors duration-200 py-1 group ${
                    isActive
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
              onClick={(e) => scrollToPageSection(e, "apply-now")}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-navy-primary/90 hover:bg-navy-dark backdrop-blur-md border border-gold/40 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(16,35,63,0.16)] transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-300/80 bg-white/70 backdrop-blur-md text-navy-primary hover:bg-white hover:border-gold transition-colors"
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
            className="lg:hidden overflow-hidden bg-white/92 backdrop-blur-xl border-t border-slate-200/80 shadow-xl"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-1 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain touch-pan-y"
            >
              {NAV_LINKS.map((item) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileServicesOpen((prev) => !prev)
                        }
                        aria-expanded={mobileServicesOpen}
                        className="w-full px-3 py-3 rounded-xl text-base font-medium text-navy-primary hover:bg-navy-primary/5 flex items-center justify-between transition-colors"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#9E7424] transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {mobileServicesOpen && (
                        <div className="pl-3 pr-1 pb-2 space-y-1.5">
                          {LOAN_SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-navy-primary bg-white/75 hover:bg-white border border-slate-200/80 transition-colors"
                            >
                              <ServiceIcon
                                icon={service.icon}
                                className="w-4 h-4 text-[#9E7424] shrink-0"
                              />
                              <span>{service.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold text-navy-primary bg-gold/20 border border-gold/45 hover:bg-gold/30 transition-colors"
                          >
                            <span>All Loan Services</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#9E7424]" aria-hidden="true" />
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                const mobileHashId = item.href.startsWith("/#")
                  ? item.href.slice(2)
                  : null;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      setMobileOpen(false);
                      if (mobileHashId) scrollToPageSection(e, mobileHashId);
                    }}
                    className="block px-3 py-3 rounded-xl text-base font-medium text-navy-primary hover:bg-navy-primary/5 transition-colors"
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-200/80">
                <Link
                  href="/#apply-now"
                  onClick={(e) => {
                    setMobileOpen(false);
                    scrollToPageSection(e, "apply-now");
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark px-5 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-4 h-4 text-gold-light" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
