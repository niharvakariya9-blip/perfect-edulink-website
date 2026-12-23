"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Phone,
  MessageCircle,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { SectionHeading } from "@/components/SectionHeading";
import {
  TARGET_ENQUIRY_EMAIL,
  buildMailtoUrl,
  sendEnquiryDirectToEmail,
  type EmailDeliveryResult,
} from "@/lib/emailDelivery";
import {
  TARGET_SMS_DIGITS,
  TARGET_SMS_DISPLAY,
  buildSmsHref,
  sendEnquiryDirectToSms,
  type SmsDeliveryResult,
} from "@/lib/smsDelivery";

interface ContactFormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Partial<ContactFormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] =
    useState<EmailDeliveryResult | null>(null);
  const [smsResult, setSmsResult] = useState<SmsDeliveryResult | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const buildContactSummaryText = (state: ContactFormState) =>
    [
      "PERFECT EDULINK PVT. LTD. — CONTACT MESSAGE",
      "",
      `Name: ${state.name.trim()}`,
      `Email: ${state.email.trim()}`,
      state.phone.trim() ? `Phone: ${state.phone.trim()}` : "",
      `Subject: ${state.subject.trim()}`,
      `Message: ${state.message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const nextErrors: Partial<ContactFormState> = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) nextErrors.subject = "Please add a subject.";
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const summaryText = buildContactSummaryText(form);
      const [emailOutcome, smsOutcome] = await Promise.all([
        sendEnquiryDirectToEmail({
          source: "contact",
          subject: `Contact Message: ${form.subject.trim()} — ${form.name.trim()}`,
          senderName: form.name.trim(),
          senderEmail: form.email.trim(),
          replyTo: form.email.trim(),
          summaryText,
          fields: {
            Name: form.name.trim(),
            Email: form.email.trim(),
            Phone: form.phone.trim() || "Not provided",
            Subject: form.subject.trim(),
            Message: form.message.trim(),
          },
        }),
        sendEnquiryDirectToSms({
          source: "contact",
          summaryText,
        }),
      ]);
      setDeliveryResult(emailOutcome);
      setSmsResult(smsOutcome);
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={
        standalone
          ? "py-12 sm:py-16 bg-transparent"
          : "scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Connect With Perfect Edulink Pvt. Ltd."
          subtitle="Reach out with your questions about loan categories, documentation checklists, or consultation scheduling."
          theme="light"
        />

        <div
          id="contact-heading"
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
        >
          {/* Left Column: Contact Placeholders, Quick CTAs & Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl bg-navy-primary/92 backdrop-blur-xl text-white p-6 sm:p-8 border border-gold/30 shadow-[0_18px_48px_rgba(16,35,63,0.14)] space-y-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Headquarters &amp; Branch Offices
                </span>
                <h3 className="font-heading text-xl font-bold text-white mt-1">
                  Office &amp; Direct Channels
                </h3>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Official Phone Numbers</p>
                    <p className="font-medium text-white">
                      <a href="tel:+919723074141" className="hover:text-gold-light transition-colors">
                        +91 97230 74141
                      </a>{" "}
                      <span className="text-slate-400">/</span>{" "}
                      <a href="tel:+916353279848" className="hover:text-gold-light transition-colors">
                        +91 63532 79848
                      </a>{" "}
                      <span className="text-xs text-slate-300">(Surat HQ)</span>
                    </p>
                    <p className="font-medium text-white mt-0.5">
                      <a href="tel:+916355645587" className="hover:text-gold-light transition-colors">
                        +91 63556 45587
                      </a>{" "}
                      <span className="text-xs text-slate-300">(Ahmedabad)</span>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MessageCircle
                      className="w-4 h-4 text-gold-light"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">WhatsApp Number (Surat HQ)</p>
                    <a
                      href={COMPANY_INFO.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-white hover:text-gold-light transition-colors"
                    >
                      {COMPANY_INFO.contact.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Business Emails</p>
                    <div className="flex flex-col gap-0.5">
                      <a
                        href={COMPANY_INFO.contact.emailHref}
                        className="font-medium text-white break-all hover:text-gold-light transition-colors"
                      >
                        {COMPANY_INFO.contact.emailDisplay}
                      </a>
                      <a
                        href={COMPANY_INFO.contact.secondaryEmailHref}
                        className="font-medium text-white break-all hover:text-gold-light transition-colors"
                      >
                        {COMPANY_INFO.contact.secondaryEmailDisplay}
                      </a>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <div className="space-y-2.5 w-full">
                    <p className="text-xs text-slate-300">
                      Our Offices (Surat HQ &amp; Ahmedabad Branch)
                    </p>
                    {COMPANY_INFO.branches.map((branch) => (
                      <div
                        key={branch.id}
                        className="rounded-xl bg-navy-dark/55 backdrop-blur-md border border-white/15 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-heading text-xs font-bold uppercase tracking-wider text-gold-light">
                            {branch.label}
                          </p>
                          {branch.isHeadquarters && (
                            <span className="rounded-full bg-gold/20 border border-gold/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-light">
                              Headquarters
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                          {branch.address}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-300">
                          <a
                            href={branch.phoneHref}
                            className="font-semibold text-white hover:text-gold-light transition-colors"
                          >
                            {branch.phoneDisplay}
                          </a>
                          {branch.secondaryPhoneDisplay &&
                            branch.secondaryPhoneHref && (
                              <a
                                href={branch.secondaryPhoneHref}
                                className="font-semibold text-white hover:text-gold-light transition-colors"
                              >
                                {branch.secondaryPhoneDisplay}
                              </a>
                            )}
                          {branch.hours && <span>{branch.hours}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-300">Business Hours</p>
                    <p className="font-medium text-white">
                      {COMPANY_INFO.contact.businessHours}
                    </p>
                  </div>
                </li>
              </ul>

              {/* Call Now & WhatsApp CTAs */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={COMPANY_INFO.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-semibold text-navy-dark hover:bg-gold-light transition-colors"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Surat HQ</span>
                </a>
                <a
                  href={COMPANY_INFO.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/45 bg-white/5 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <MessageCircle
                    className="w-4 h-4 text-gold-light"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            {/* Office Directions / Google Maps Card */}
            <div className="rounded-3xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 text-center space-y-3.5 shadow-[0_14px_38px_rgba(16,35,63,0.07)]">
              <div className="w-11 h-11 rounded-full bg-navy-primary/5 border border-navy-primary/15 mx-auto flex items-center justify-center">
                <MapPin
                  className="w-5 h-5 text-navy-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="font-heading text-sm font-bold text-navy-primary">
                Office Directions on Google Maps
              </p>
              <p className="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
                {COMPANY_INFO.contact.mapLabel}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                {COMPANY_INFO.branches.map((branch) => (
                  <a
                    key={branch.id}
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300/80 bg-white/80 px-3.5 py-2 text-xs font-semibold text-navy-primary hover:border-gold hover:bg-navy-primary hover:text-gold-light transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{branch.city} Map</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-white/80 bg-white/65 backdrop-blur-xl p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(16,35,63,0.09)]"
          >
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-primary">
              Send a General Message
            </h3>
            <p className="text-sm text-ink-muted mt-1.5 mb-6">
              For detailed loan requests, you may also use the structured{" "}
              <a
                href="#apply-now"
                className="font-semibold text-navy-primary underline decoration-gold underline-offset-4"
              >
                Apply Now Enquiry Form
              </a>
              .
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl bg-white/80 border border-slate-200/80 p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  {deliveryResult?.status === "sent" ||
                  smsResult?.status === "sent" ? (
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-6 h-6 text-amber-600 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <h4 className="font-heading text-lg font-bold text-navy-primary">
                    {deliveryResult?.status === "sent" &&
                    smsResult?.status === "sent"
                      ? "Message Sent via Email & SMS"
                      : deliveryResult?.status === "sent"
                      ? "Message Sent to Email"
                      : smsResult?.status === "sent"
                      ? `Message Sent via SMS (${TARGET_SMS_DISPLAY})`
                      : deliveryResult?.status === "activation_pending"
                      ? "One-Time Email Activation Required"
                      : "Direct Email / SMS Delivery Pending Setup"}
                  </h4>
                </div>
                <div className="text-xs sm:text-sm text-ink-muted leading-relaxed space-y-1">
                  <p>
                    <strong className="text-navy-primary">
                      Email ({TARGET_ENQUIRY_EMAIL}):
                    </strong>{" "}
                    {deliveryResult?.status === "sent"
                      ? "Sent automatically."
                      : deliveryResult?.status === "activation_pending"
                      ? "Open inbox once to click FormSubmit's activation link."
                      : deliveryResult?.errorMessage ||
                        "SMTP / Resend / Web3Forms key required for automatic inbox delivery."}
                  </p>
                  <p>
                    <strong className="text-navy-primary">
                      SMS ({TARGET_SMS_DISPLAY}):
                    </strong>{" "}
                    {smsResult?.status === "sent"
                      ? "Text message delivered automatically."
                      : smsResult?.errorMessage ||
                        "SMS Gateway API key (Fast2SMS / MSG91 / Twilio) required for automatic SMS."}
                  </p>
                </div>
                {(deliveryResult?.status !== "sent" ||
                  smsResult?.status !== "sent") && (
                  <div className="flex flex-wrap gap-2.5">
                    {deliveryResult?.status !== "sent" && (
                      <a
                        href={buildMailtoUrl(
                          TARGET_ENQUIRY_EMAIL,
                          `Contact Message: ${form.subject} — ${form.name}`,
                          buildContactSummaryText(form)
                        )}
                        className="inline-flex items-center gap-2 rounded-xl bg-navy-primary px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-navy-dark transition-colors"
                      >
                        <Mail
                          className="w-4 h-4 text-gold-light"
                          aria-hidden="true"
                        />
                        <span>Send via Email App ({TARGET_ENQUIRY_EMAIL})</span>
                      </a>
                    )}
                    {smsResult?.status !== "sent" && (
                      <a
                        href={buildSmsHref(
                          TARGET_SMS_DIGITS,
                          buildContactSummaryText(form)
                        )}
                        className="inline-flex items-center gap-2 rounded-xl border border-navy-primary/25 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-navy-primary hover:bg-slate-50 transition-colors"
                      >
                        <MessageSquare
                          className="w-4 h-4 text-[#9E7424]"
                          aria-hidden="true"
                        />
                        <span>Send SMS Fallback ({TARGET_SMS_DISPLAY})</span>
                      </a>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_CONTACT);
                    setDeliveryResult(null);
                    setSmsResult(null);
                    setSubmitted(false);
                  }}
                  className="rounded-xl bg-navy-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-dark transition-colors cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Full Name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      className="w-full rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/15"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      className="w-full rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/15"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="10-digit number"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="e.g., Home Loan Consultation"
                      value={form.subject}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, subject: e.target.value }));
                        setErrors((p) => ({ ...p, subject: undefined }));
                      }}
                      className="w-full rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/15"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-navy-primary mb-1.5"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="How can our consultancy assist you?"
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    className="w-full rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 focus:border-navy-primary focus:outline-none focus:ring-2 focus:ring-navy-primary/15"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark disabled:opacity-60 disabled:cursor-not-allowed px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(16,35,63,0.16)] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-gold-light" aria-hidden="true" />
                  <span>{submitting ? "Submitting..." : "Submit"}</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
