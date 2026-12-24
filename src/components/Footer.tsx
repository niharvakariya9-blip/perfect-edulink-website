import Link from "next/link";
import {
  Mail,
  MapPin,
  Clock,
  ShieldAlert,
  MessageCircle,
  Globe,
  Phone,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COMPANY_INFO } from "@/data/company";
import { LOAN_SERVICES } from "@/data/services";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "All Loan Services", href: "/services" },
  { label: "Achievements", href: "/achievements" },
  { label: "Career", href: "/career" },
  { label: "Gallery", href: "/gallery" },
  { label: "EMI Calculator", href: "/#emi-calculator" },
  { label: "Apply Now", href: "/#apply-now" },
  { label: "FAQ", href: "/about#faq" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="relative z-10 bg-white/70 backdrop-blur-xl text-ink-muted border-t border-slate-200/80 shadow-[0_-10px_35px_rgba(16,35,63,0.05)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              {COMPANY_INFO.shortDescription}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-gold/45 bg-gold/15 backdrop-blur-md px-3.5 py-2 text-xs font-medium text-navy-primary">
              <span>Loan Consultancy &amp; Application Assistance</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={COMPANY_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Perfect EduLink Pvt. Ltd."
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/80 hover:border-gold px-3 py-1.5 text-xs font-semibold text-navy-primary transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.branches[0].mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Business Profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/80 hover:border-gold px-3 py-1.5 text-xs font-semibold text-navy-primary transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#9E7424]" aria-hidden="true" />
                <span>Google Profile</span>
              </a>
              <a
                href={COMPANY_INFO.contact.phoneHref}
                aria-label="Call Surat Head Office"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/80 hover:border-gold px-3 py-1.5 text-xs font-semibold text-navy-primary transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#9E7424]" aria-hidden="true" />
                <span>Call HQ</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy-primary mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-ink-muted hover:text-navy-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Loan Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy-primary mb-4">
              Loan Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {LOAN_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-ink-muted hover:text-navy-primary transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-navy-primary mb-4">
              Offices &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm">
              {COMPANY_INFO.branches.map((branch) => (
                <li key={branch.id} className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#9E7424] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <span className="font-semibold text-navy-primary block text-xs uppercase tracking-wider">
                      {branch.label}
                    </span>
                    <span className="text-xs text-ink-muted leading-relaxed block">
                      {branch.address}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                      <a
                        href={branch.phoneHref}
                        className="text-xs font-semibold text-navy-primary hover:text-[#9E7424] transition-colors inline-block"
                      >
                        {branch.phoneDisplay}
                      </a>
                      {branch.secondaryPhoneDisplay &&
                        branch.secondaryPhoneHref && (
                          <a
                            href={branch.secondaryPhoneHref}
                            className="text-xs font-semibold text-navy-primary hover:text-[#9E7424] transition-colors inline-block"
                          >
                            {branch.secondaryPhoneDisplay}
                          </a>
                        )}
                    </div>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-2.5 pt-1">
                <Mail className="w-4 h-4 text-[#9E7424] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={COMPANY_INFO.contact.emailHref}
                    className="break-all text-xs text-ink-muted hover:text-navy-primary transition-colors"
                  >
                    {COMPANY_INFO.contact.emailDisplay}
                  </a>
                  <a
                    href={COMPANY_INFO.contact.secondaryEmailHref}
                    className="break-all text-xs text-ink-muted hover:text-navy-primary transition-colors"
                  >
                    {COMPANY_INFO.contact.secondaryEmailDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#9E7424] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="text-xs text-ink-muted">{COMPANY_INFO.contact.businessHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory & Consultancy Disclaimer */}
        <div className="mt-12 rounded-2xl border border-gold/40 bg-white/75 backdrop-blur-md p-4 sm:p-5 flex items-start gap-3">
          <ShieldAlert
            className="w-5 h-5 text-[#9E7424] shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs sm:text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-navy-primary">Disclaimer: </span>
            {COMPANY_INFO.disclaimer}
          </div>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <div className="text-center sm:text-left space-y-1">
            <p>
              &copy; {currentYear} {COMPANY_INFO.fullName} All rights reserved.
            </p>
            <p className="text-[11px] text-ink-muted/90">
              Official Website — Personalized Education, Home, Mortgage,
              Agriculture &amp; Government Loan (4%) Consultancy (Surat HQ &amp;
              Ahmedabad).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <Link
              href="/privacy-policy"
              className="hover:text-navy-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-navy-primary transition-colors"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
