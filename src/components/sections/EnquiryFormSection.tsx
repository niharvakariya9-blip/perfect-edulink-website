"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  Mail,
  MessageSquare,
  Send,
  Copy,
  Check,
  RotateCcw,
} from "lucide-react";
import { INDIA_STATES, INDIA_STATES_CITIES } from "@/data/indiaLocations";
import { SectionHeading } from "@/components/SectionHeading";
import { formatINR } from "@/lib/emi";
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
import type { EnquiryFormData } from "@/types";

const LOAN_TYPE_OPTIONS = [
  "Education Loan",
  "Home Loan",
  "Mortgage Loan",
  "Agriculture Loan",
];

const EMPLOYMENT_OPTIONS = [
  "Salaried",
  "Self-Employed Professional",
  "Business Owner / MSME",
  "Student / Parent Co-Applicant",
  "Farmer / Agri-Enterprise",
  "Other",
];

const GUARDIAN_RELATION_OPTIONS = [
  "Father",
  "Mother",
  "Legal Guardian",
  "Spouse",
  "Sibling / Other Relative",
];

const GUARDIAN_OCCUPATION_OPTIONS = [
  "Salaried",
  "Business / Self-Employed",
  "Farmer / Agriculture",
  "Retired / Pensioner",
  "Other",
];

const CONTACT_METHOD_OPTIONS = ["WhatsApp", "Phone Call", "Email"];

const INITIAL_FORM: EnquiryFormData = {
  fullName: "",
  mobileNumber: "",
  email: "",
  city: "",
  state: "",
  guardianName: "",
  guardianRelation: "",
  guardianMobile: "",
  guardianOccupation: "",
  guardianMonthlyIncome: "",
  loanType: "",
  requiredAmount: "",
  employmentType: "",
  monthlyIncome: "",
  preferredContactMethod: "",
  message: "",
  consent: false,
};

type FormErrors = Partial<Record<keyof EnquiryFormData, string>>;

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function validateEnquiryForm(data: EnquiryFormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const normalizedMobile = normalizeIndianMobile(data.mobileNumber);
  if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    errors.mobileNumber =
      "Enter a valid 10-digit Indian mobile number starting with 6–9.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.city.trim()) {
    errors.city = "Please enter your city.";
  }

  if (!data.state.trim()) {
    errors.state = "Please enter your state.";
  }

  if (!data.loanType) {
    errors.loanType = "Please select a loan type.";
  }

  if (data.loanType === "Education Loan") {
    if (!data.guardianName.trim() || data.guardianName.trim().length < 2) {
      errors.guardianName =
        "Please enter guardian / co-applicant full name (at least 2 characters).";
    }
    if (!data.guardianRelation) {
      errors.guardianRelation = "Please select relationship with student.";
    }
    const normalizedGuardianMobile = normalizeIndianMobile(data.guardianMobile);
    if (!/^[6-9]\d{9}$/.test(normalizedGuardianMobile)) {
      errors.guardianMobile =
        "Enter a valid 10-digit guardian mobile number starting with 6–9.";
    }
    if (!data.guardianOccupation) {
      errors.guardianOccupation = "Please select guardian occupation.";
    }
    const gIncomeVal = Number(data.guardianMonthlyIncome);
    if (
      !data.guardianMonthlyIncome.trim() ||
      !Number.isFinite(gIncomeVal) ||
      gIncomeVal < 0
    ) {
      errors.guardianMonthlyIncome =
        "Please enter a valid guardian monthly income (₹).";
    }
  }

  const amountVal = Number(data.requiredAmount);
  if (
    !data.requiredAmount.trim() ||
    !Number.isFinite(amountVal) ||
    amountVal < 10000
  ) {
    errors.requiredAmount =
      "Enter a valid required loan amount (minimum ₹10,000).";
  }

  if (!data.employmentType) {
    errors.employmentType = "Please select your employment type.";
  }

  if (data.loanType !== "Education Loan") {
    const incomeVal = Number(data.monthlyIncome);
    if (
      !data.monthlyIncome.trim() ||
      !Number.isFinite(incomeVal) ||
      incomeVal < 0
    ) {
      errors.monthlyIncome = "Please enter a valid monthly income figure (₹).";
    }
  }

  if (!data.preferredContactMethod) {
    errors.preferredContactMethod = "Please choose a preferred contact method.";
  }

  if (!data.consent) {
    errors.consent =
      "Please confirm consent before submitting your loan enquiry.";
  }

  return errors;
}

function buildEnquirySummary(data: EnquiryFormData): string {
  const isEducation = data.loanType === "Education Loan";
  return [
    "PERFECT EDULINK PVT. LTD. — NEW LOAN ENQUIRY",
    "",
    `Full Name: ${data.fullName.trim()}`,
    `Mobile Number: +91 ${normalizeIndianMobile(data.mobileNumber)}`,
    `Email Address: ${data.email.trim()}`,
    `City / State: ${data.city.trim()}, ${data.state.trim()}`,
    ...(isEducation
      ? [
          "",
          "Guardian / Co-Applicant Details:",
          `Guardian Name: ${data.guardianName.trim()}`,
          `Relationship: ${data.guardianRelation}`,
          `Guardian Mobile: +91 ${normalizeIndianMobile(data.guardianMobile)}`,
          `Guardian Occupation: ${data.guardianOccupation}`,
          `Guardian Monthly Income: ${formatINR(
            Number(data.guardianMonthlyIncome)
          )}`,
        ]
      : []),
    "",
    `Loan Type: ${data.loanType}`,
    `Required Loan Amount: ${formatINR(Number(data.requiredAmount))}`,
    `Employment Type: ${data.employmentType}`,
    ...(!isEducation
      ? [`Monthly Income: ${formatINR(Number(data.monthlyIncome))}`]
      : []),
    `Preferred Contact Method: ${data.preferredContactMethod}`,
    data.message.trim() ? `Message: ${data.message.trim()}` : "",
  ]
    .filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""))
    .join("\n");
}

function buildEmailFields(data: EnquiryFormData): Record<string, string> {
  const isEducation = data.loanType === "Education Loan";
  const fields: Record<string, string> = {
    "Full Name": data.fullName.trim(),
    "Mobile Number": `+91 ${normalizeIndianMobile(data.mobileNumber)}`,
    "Email Address": data.email.trim(),
    "City / State": `${data.city.trim()}, ${data.state.trim()}`,
    "Loan Type": data.loanType,
    "Required Loan Amount": formatINR(Number(data.requiredAmount)),
    "Employment Type": data.employmentType,
    "Preferred Contact Method": data.preferredContactMethod,
  };

  if (!isEducation) {
    fields["Monthly Income"] = formatINR(Number(data.monthlyIncome));
  }

  if (isEducation) {
    fields["Guardian Name"] = data.guardianName.trim();
    fields["Relationship with Student"] = data.guardianRelation;
    fields["Guardian Mobile"] = `+91 ${normalizeIndianMobile(
      data.guardianMobile
    )}`;
    fields["Guardian Occupation"] = data.guardianOccupation;
    fields["Guardian Monthly Income"] = formatINR(
      Number(data.guardianMonthlyIncome)
    );
  }

  if (data.message.trim()) {
    fields["Message"] = data.message.trim();
  }

  return fields;
}

export function EnquiryFormSection({
  defaultLoanType = "",
}: {
  defaultLoanType?: string;
}) {
  const [formData, setFormData] = useState<EnquiryFormData>({
    ...INITIAL_FORM,
    loanType: defaultLoanType,
  });
  const [customCity, setCustomCity] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [deliveryResult, setDeliveryResult] =
    useState<EmailDeliveryResult | null>(null);
  const [smsResult, setSmsResult] = useState<SmsDeliveryResult | null>(null);
  const [submittedData, setSubmittedData] = useState<EnquiryFormData | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const isEducationLoan = formData.loanType === "Education Loan";
  const availableCities = formData.state
    ? INDIA_STATES_CITIES[formData.state] ?? []
    : [];
  const isOtherCity = formData.city === "Other City";

  const handleFieldChange = (
    field: keyof EnquiryFormData,
    value: string | boolean
  ) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "state") {
        next.city = "";
      }
      if (field === "loanType" && value === "Education Loan") {
        next.monthlyIncome = "";
      }
      return next;
    });
    if (field === "state") {
      setCustomCity("");
    }
    if (field === "city" && value !== "Other City") {
      setCustomCity("");
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      if (field === "state") {
        delete next.city;
      }
      if (field === "loanType") {
        if (value === "Education Loan") {
          delete next.monthlyIncome;
        } else {
          delete next.guardianName;
          delete next.guardianRelation;
          delete next.guardianMobile;
          delete next.guardianOccupation;
          delete next.guardianMonthlyIncome;
        }
      }
      return next;
    });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const resolvedData: EnquiryFormData = {
      ...formData,
      city: isOtherCity ? customCity.trim() : formData.city,
    };
    const validationErrors = validateEnquiryForm(resolvedData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const summaryText = buildEnquirySummary(resolvedData);
      const [emailOutcome, smsOutcome] = await Promise.all([
        sendEnquiryDirectToEmail({
          source: "enquiry",
          subject: `New ${resolvedData.loanType} Enquiry — ${resolvedData.fullName.trim()}`,
          senderName: resolvedData.fullName.trim(),
          senderEmail: resolvedData.email.trim(),
          replyTo: resolvedData.email.trim(),
          summaryText,
          fields: buildEmailFields(resolvedData),
        }),
        sendEnquiryDirectToSms({
          source: "enquiry",
          summaryText,
        }),
      ]);
      setDeliveryResult(emailOutcome);
      setSmsResult(smsOutcome);
      setSubmittedData(resolvedData);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(buildEnquirySummary(submittedData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleResetForm = () => {
    setFormData({ ...INITIAL_FORM, loanType: defaultLoanType });
    setCustomCity("");
    setErrors({});
    setDeliveryResult(null);
    setSmsResult(null);
    setSubmittedData(null);
    setCopied(false);
  };

  const inputBaseClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white/85 backdrop-blur-md px-4 py-2.5 text-sm text-navy-primary placeholder:text-slate-400 [&>option]:bg-white [&>option]:text-navy-primary focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : "border-slate-300/90 focus:border-navy-primary focus:ring-navy-primary/15"
    }`;

  return (
    <section
      id="apply-now"
      aria-labelledby="apply-now-heading"
      className="scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Apply Now"
          title="Loan Consultancy Enquiry Form"
          subtitle={`Fill in your loan requirements below and submit directly to ${TARGET_ENQUIRY_EMAIL} for consultation.`}
          theme="light"
        />

        {/* Sensitive Information Guard Notice */}
        <div
          id="apply-now-heading"
          className="mt-8 rounded-2xl border border-gold/45 bg-navy-primary/92 backdrop-blur-xl text-white p-4 sm:p-5 flex items-start gap-3 shadow-sm"
        >
          <Lock
            className="w-5 h-5 text-gold-light shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs sm:text-sm leading-relaxed text-slate-200">
            <span className="font-semibold text-gold-light">
              Privacy &amp; Safety Reminder:{" "}
            </span>
            Please do <strong>not</strong> enter your or your guardian&apos;s
            Aadhaar number, PAN number, bank account details, card numbers, or
            OTP/PIN credentials in this initial enquiry form.
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mt-6 rounded-3xl bg-white/68 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(16,35,63,0.09)] p-6 sm:p-10"
        >
          {submittedData ? (
            <div role="status" aria-live="polite" className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-slate-200/80 pb-6">
                <div
                  className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 ${
                    deliveryResult?.status === "sent" ||
                    smsResult?.status === "sent"
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-amber-50 border-amber-200"
                  }`}
                >
                  {deliveryResult?.status === "sent" ||
                  smsResult?.status === "sent" ? (
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-600"
                      aria-hidden="true"
                    />
                  ) : (
                    <AlertCircle
                      className="w-6 h-6 text-amber-600"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy-primary">
                    {deliveryResult?.status === "sent" &&
                    smsResult?.status === "sent"
                      ? "Enquiry Sent via Email & SMS"
                      : deliveryResult?.status === "sent"
                      ? "Enquiry Sent to Email"
                      : smsResult?.status === "sent"
                      ? `Enquiry Sent via SMS (${TARGET_SMS_DISPLAY})`
                      : deliveryResult?.status === "activation_pending"
                      ? "One-Time Email Activation Required"
                      : "Direct Email / SMS Delivery Pending Setup"}
                  </h3>
                  <div className="text-sm text-ink-muted mt-1 space-y-1">
                    <p>
                      <strong className="text-navy-primary">
                        Email ({TARGET_ENQUIRY_EMAIL}):
                      </strong>{" "}
                      {deliveryResult?.status === "sent"
                        ? "Sent automatically."
                        : deliveryResult?.status === "activation_pending"
                        ? "Open inbox once to click the FormSubmit activation link."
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
                </div>
              </div>

              {/* Fallback Email & SMS Buttons when automated API keys are not active */}
              {(deliveryResult?.status !== "sent" ||
                smsResult?.status !== "sent") && (
                <div className="flex flex-wrap items-center gap-3">
                  {deliveryResult?.status !== "sent" && (
                    <a
                      href={buildMailtoUrl(
                        TARGET_ENQUIRY_EMAIL,
                        `New ${submittedData.loanType} Enquiry — ${submittedData.fullName}`,
                        buildEnquirySummary(submittedData)
                      )}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors"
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
                        buildEnquirySummary(submittedData)
                      )}
                      className="inline-flex items-center gap-2 rounded-xl border border-navy-primary/25 bg-white/85 hover:bg-white text-navy-primary px-5 py-3 text-sm font-semibold shadow-sm transition-colors"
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

              {/* Structured Summary */}
              <div className="rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-md p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-xs text-ink-muted block">Full Name</span>
                  <span className="font-semibold text-navy-primary">
                    {submittedData.fullName}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">
                    Mobile Number
                  </span>
                  <span className="font-semibold text-navy-primary">
                    +91 {normalizeIndianMobile(submittedData.mobileNumber)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">
                    Email Address
                  </span>
                  <span className="font-semibold text-navy-primary break-all">
                    {submittedData.email}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">Location</span>
                  <span className="font-semibold text-navy-primary">
                    {submittedData.city}, {submittedData.state}
                  </span>
                </div>

                {submittedData.loanType === "Education Loan" && (
                  <>
                    <div className="sm:col-span-2 pt-2 border-t border-slate-200/80">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#9E7424]">
                        Guardian / Co-Applicant Details
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-ink-muted block">
                        Guardian Name &amp; Relation
                      </span>
                      <span className="font-semibold text-navy-primary">
                        {submittedData.guardianName} (
                        {submittedData.guardianRelation})
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-ink-muted block">
                        Guardian Mobile
                      </span>
                      <span className="font-semibold text-navy-primary">
                        +91 {normalizeIndianMobile(submittedData.guardianMobile)}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-ink-muted block">
                        Guardian Occupation
                      </span>
                      <span className="font-semibold text-navy-primary">
                        {submittedData.guardianOccupation}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-ink-muted block">
                        Guardian Monthly Income
                      </span>
                      <span className="font-semibold text-navy-primary">
                        {formatINR(Number(submittedData.guardianMonthlyIncome))}
                      </span>
                    </div>
                  </>
                )}

                <div className="sm:col-span-2 pt-2 border-t border-slate-200/80">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9E7424]">
                    Loan Details
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">Loan Type</span>
                  <span className="font-semibold text-navy-primary">
                    {submittedData.loanType}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">
                    Required Loan Amount
                  </span>
                  <span className="font-semibold text-navy-primary">
                    {formatINR(Number(submittedData.requiredAmount))}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">
                    Employment Type
                  </span>
                  <span className="font-semibold text-navy-primary">
                    {submittedData.employmentType}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-ink-muted block">
                    {submittedData.loanType === "Education Loan"
                      ? "Preferred Contact Method"
                      : "Monthly Income & Contact"}
                  </span>
                  <span className="font-semibold text-navy-primary">
                    {submittedData.loanType === "Education Loan"
                      ? submittedData.preferredContactMethod
                      : `${formatINR(Number(submittedData.monthlyIncome))} · ${
                          submittedData.preferredContactMethod
                        }`}
                  </span>
                </div>
                {submittedData.message.trim() && (
                  <div className="sm:col-span-2 pt-2 border-t border-slate-200/80">
                    <span className="text-xs text-ink-muted block">
                      Additional Message
                    </span>
                    <span className="text-navy-primary">{submittedData.message}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-4 h-4 text-gold-light"
                        aria-hidden="true"
                      />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="w-4 h-4 text-gold-light"
                        aria-hidden="true"
                      />
                      <span>Copy Enquiry Summary</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-navy-primary hover:bg-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Edit / New Enquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-9">
              {/* Section 1: Personal Information */}
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-5">
                  <span className="w-7 h-7 rounded-lg bg-navy-primary text-gold-light text-xs font-bold flex items-center justify-center">
                    01
                  </span>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    Personal Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="enquiry-fullName"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleFieldChange("fullName", e.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "err-fullName" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p
                        id="err-fullName"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-mobile"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Mobile Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-mobile"
                      name="mobileNumber"
                      type="tel"
                      autoComplete="tel"
                      placeholder="10-digit mobile number"
                      value={formData.mobileNumber}
                      onChange={(e) =>
                        handleFieldChange("mobileNumber", e.target.value)
                      }
                      aria-invalid={Boolean(errors.mobileNumber)}
                      aria-describedby={
                        errors.mobileNumber ? "err-mobile" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.mobileNumber))}
                    />
                    {errors.mobileNumber && (
                      <p
                        id="err-mobile"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "err-email" : undefined}
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p
                        id="err-email"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-state"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      State <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-state"
                      name="state"
                      autoComplete="address-level1"
                      value={formData.state}
                      onChange={(e) =>
                        handleFieldChange("state", e.target.value)
                      }
                      aria-invalid={Boolean(errors.state)}
                      aria-describedby={errors.state ? "err-state" : undefined}
                      className={inputBaseClass(Boolean(errors.state))}
                    >
                      <option value="">Select State</option>
                      {INDIA_STATES.map((stateName) => (
                        <option key={stateName} value={stateName}>
                          {stateName}
                        </option>
                      ))}
                    </select>
                    {errors.state && (
                      <p
                        id="err-state"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.state}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-city"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      City <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-city"
                      name="city"
                      autoComplete="address-level2"
                      value={formData.city}
                      disabled={!formData.state}
                      onChange={(e) => handleFieldChange("city", e.target.value)}
                      aria-invalid={Boolean(errors.city)}
                      aria-describedby={errors.city ? "err-city" : undefined}
                      className={`${inputBaseClass(Boolean(errors.city))} ${
                        !formData.state ? "opacity-60 cursor-not-allowed" : ""
                      }`}
                    >
                      <option value="">
                        {formData.state ? "Select City" : "Select State First"}
                      </option>
                      {availableCities.map((cityName) => (
                        <option key={cityName} value={cityName}>
                          {cityName}
                        </option>
                      ))}
                      {formData.state && (
                        <option value="Other City">Other City</option>
                      )}
                    </select>
                    {isOtherCity && (
                      <input
                        id="enquiry-custom-city"
                        type="text"
                        placeholder="Enter your city / town name"
                        value={customCity}
                        onChange={(e) => {
                          setCustomCity(e.target.value);
                          if (errors.city) {
                            setErrors((prev) => {
                              const next = { ...prev };
                              delete next.city;
                              return next;
                            });
                          }
                        }}
                        className={`${inputBaseClass(Boolean(errors.city))} mt-2.5`}
                      />
                    )}
                    {errors.city && (
                      <p
                        id="err-city"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Section 2: Loan Information */}
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-5">
                  <span className="w-7 h-7 rounded-lg bg-navy-primary text-gold-light text-xs font-bold flex items-center justify-center">
                    02
                  </span>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    Loan Information
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-loanType"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Loan Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-loanType"
                      name="loanType"
                      value={formData.loanType}
                      onChange={(e) =>
                        handleFieldChange("loanType", e.target.value)
                      }
                      aria-invalid={Boolean(errors.loanType)}
                      aria-describedby={
                        errors.loanType ? "err-loanType" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.loanType))}
                    >
                      <option value="">Select Loan Category</option>
                      {LOAN_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.loanType && (
                      <p
                        id="err-loanType"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.loanType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-requiredAmount"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Required Loan Amount (₹){" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="enquiry-requiredAmount"
                      name="requiredAmount"
                      type="number"
                      min={10000}
                      placeholder="e.g., 1000000"
                      value={formData.requiredAmount}
                      onChange={(e) =>
                        handleFieldChange("requiredAmount", e.target.value)
                      }
                      aria-invalid={Boolean(errors.requiredAmount)}
                      aria-describedby={
                        errors.requiredAmount ? "err-requiredAmount" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.requiredAmount))}
                    />
                    {errors.requiredAmount && (
                      <p
                        id="err-requiredAmount"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.requiredAmount}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-employmentType"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Employment Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-employmentType"
                      name="employmentType"
                      value={formData.employmentType}
                      onChange={(e) =>
                        handleFieldChange("employmentType", e.target.value)
                      }
                      aria-invalid={Boolean(errors.employmentType)}
                      aria-describedby={
                        errors.employmentType ? "err-employmentType" : undefined
                      }
                      className={inputBaseClass(Boolean(errors.employmentType))}
                    >
                      <option value="">Select Employment Type</option>
                      {EMPLOYMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.employmentType && (
                      <p
                        id="err-employmentType"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.employmentType}
                      </p>
                    )}
                  </div>

                  {!isEducationLoan && (
                    <div>
                      <label
                        htmlFor="enquiry-monthlyIncome"
                        className="block text-sm font-semibold text-navy-primary mb-1.5"
                      >
                        Monthly Income (₹){" "}
                        <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="enquiry-monthlyIncome"
                        name="monthlyIncome"
                        type="number"
                        min={0}
                        placeholder="e.g., 75000"
                        value={formData.monthlyIncome}
                        onChange={(e) =>
                          handleFieldChange("monthlyIncome", e.target.value)
                        }
                        aria-invalid={Boolean(errors.monthlyIncome)}
                        aria-describedby={
                          errors.monthlyIncome ? "err-monthlyIncome" : undefined
                        }
                        className={inputBaseClass(Boolean(errors.monthlyIncome))}
                      />
                      {errors.monthlyIncome && (
                        <p
                          id="err-monthlyIncome"
                          className="mt-1.5 text-xs font-medium text-red-600"
                        >
                          {errors.monthlyIncome}
                        </p>
                      )}
                    </div>
                  )}

                  <div className={isEducationLoan ? "" : "sm:col-span-2"}>
                    <label
                      htmlFor="enquiry-contactMethod"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Preferred Contact Method{" "}
                      <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="enquiry-contactMethod"
                      name="preferredContactMethod"
                      value={formData.preferredContactMethod}
                      onChange={(e) =>
                        handleFieldChange(
                          "preferredContactMethod",
                          e.target.value
                        )
                      }
                      aria-invalid={Boolean(errors.preferredContactMethod)}
                      aria-describedby={
                        errors.preferredContactMethod
                          ? "err-contactMethod"
                          : undefined
                      }
                      className={inputBaseClass(
                        Boolean(errors.preferredContactMethod)
                      )}
                    >
                      <option value="">Select Preferred Contact Method</option>
                      {CONTACT_METHOD_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.preferredContactMethod && (
                      <p
                        id="err-contactMethod"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.preferredContactMethod}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Conditional Guardian / Co-Applicant Section for Education Loan */}
              <AnimatePresence initial={false}>
                {isEducationLoan && (
                  <motion.div
                    key="guardian-details-block"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <div className="rounded-2xl border border-gold/55 bg-white/75 backdrop-blur-md p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80 mb-5">
                        <div className="flex items-center gap-3">
                          <span className="w-7 h-7 rounded-lg bg-gold text-navy-dark text-xs font-bold flex items-center justify-center">
                            ED
                          </span>
                          <h3 className="font-heading text-lg font-bold text-navy-primary">
                            Guardian / Co-Applicant Details
                          </h3>
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-light bg-navy-primary px-2.5 py-1 rounded-full">
                          Required for Education Loan
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="enquiry-guardianName"
                            className="block text-sm font-semibold text-navy-primary mb-1.5"
                          >
                            Guardian / Parent Full Name{" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="enquiry-guardianName"
                            name="guardianName"
                            type="text"
                            placeholder="Enter guardian or co-applicant full name"
                            value={formData.guardianName}
                            onChange={(e) =>
                              handleFieldChange("guardianName", e.target.value)
                            }
                            aria-invalid={Boolean(errors.guardianName)}
                            aria-describedby={
                              errors.guardianName ? "err-guardianName" : undefined
                            }
                            className={inputBaseClass(
                              Boolean(errors.guardianName)
                            )}
                          />
                          {errors.guardianName && (
                            <p
                              id="err-guardianName"
                              className="mt-1.5 text-xs font-medium text-red-600"
                            >
                              {errors.guardianName}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-guardianRelation"
                            className="block text-sm font-semibold text-navy-primary mb-1.5"
                          >
                            Relationship with Student{" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <select
                            id="enquiry-guardianRelation"
                            name="guardianRelation"
                            value={formData.guardianRelation}
                            onChange={(e) =>
                              handleFieldChange(
                                "guardianRelation",
                                e.target.value
                              )
                            }
                            aria-invalid={Boolean(errors.guardianRelation)}
                            aria-describedby={
                              errors.guardianRelation
                                ? "err-guardianRelation"
                                : undefined
                            }
                            className={inputBaseClass(
                              Boolean(errors.guardianRelation)
                            )}
                          >
                            <option value="">Select Relationship</option>
                            {GUARDIAN_RELATION_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.guardianRelation && (
                            <p
                              id="err-guardianRelation"
                              className="mt-1.5 text-xs font-medium text-red-600"
                            >
                              {errors.guardianRelation}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-guardianMobile"
                            className="block text-sm font-semibold text-navy-primary mb-1.5"
                          >
                            Guardian Mobile Number{" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="enquiry-guardianMobile"
                            name="guardianMobile"
                            type="tel"
                            placeholder="10-digit guardian mobile number"
                            value={formData.guardianMobile}
                            onChange={(e) =>
                              handleFieldChange(
                                "guardianMobile",
                                e.target.value
                              )
                            }
                            aria-invalid={Boolean(errors.guardianMobile)}
                            aria-describedby={
                              errors.guardianMobile
                                ? "err-guardianMobile"
                                : undefined
                            }
                            className={inputBaseClass(
                              Boolean(errors.guardianMobile)
                            )}
                          />
                          {errors.guardianMobile && (
                            <p
                              id="err-guardianMobile"
                              className="mt-1.5 text-xs font-medium text-red-600"
                            >
                              {errors.guardianMobile}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-guardianOccupation"
                            className="block text-sm font-semibold text-navy-primary mb-1.5"
                          >
                            Guardian Occupation{" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <select
                            id="enquiry-guardianOccupation"
                            name="guardianOccupation"
                            value={formData.guardianOccupation}
                            onChange={(e) =>
                              handleFieldChange(
                                "guardianOccupation",
                                e.target.value
                              )
                            }
                            aria-invalid={Boolean(errors.guardianOccupation)}
                            aria-describedby={
                              errors.guardianOccupation
                                ? "err-guardianOccupation"
                                : undefined
                            }
                            className={inputBaseClass(
                              Boolean(errors.guardianOccupation)
                            )}
                          >
                            <option value="">Select Guardian Occupation</option>
                            {GUARDIAN_OCCUPATION_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          {errors.guardianOccupation && (
                            <p
                              id="err-guardianOccupation"
                              className="mt-1.5 text-xs font-medium text-red-600"
                            >
                              {errors.guardianOccupation}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="enquiry-guardianIncome"
                            className="block text-sm font-semibold text-navy-primary mb-1.5"
                          >
                            Guardian Monthly Income (₹){" "}
                            <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="enquiry-guardianIncome"
                            name="guardianMonthlyIncome"
                            type="number"
                            min={0}
                            placeholder="e.g., 80000"
                            value={formData.guardianMonthlyIncome}
                            onChange={(e) =>
                              handleFieldChange(
                                "guardianMonthlyIncome",
                                e.target.value
                              )
                            }
                            aria-invalid={Boolean(errors.guardianMonthlyIncome)}
                            aria-describedby={
                              errors.guardianMonthlyIncome
                                ? "err-guardianIncome"
                                : undefined
                            }
                            className={inputBaseClass(
                              Boolean(errors.guardianMonthlyIncome)
                            )}
                          />
                          {errors.guardianMonthlyIncome && (
                            <p
                              id="err-guardianIncome"
                              className="mt-1.5 text-xs font-medium text-red-600"
                            >
                              {errors.guardianMonthlyIncome}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Section 3: Additional Details */}
              <div>
                <div className="flex items-center gap-3 pb-3 border-b border-slate-200/80 mb-5">
                  <span className="w-7 h-7 rounded-lg bg-navy-primary text-gold-light text-xs font-bold flex items-center justify-center">
                    03
                  </span>
                  <h3 className="font-heading text-lg font-bold text-navy-primary">
                    Additional Information
                  </h3>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-navy-primary mb-1.5"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      placeholder="Briefly describe your timeline or requirement (do not include Aadhaar, PAN, or bank details)..."
                      value={formData.message}
                      onChange={(e) =>
                        handleFieldChange("message", e.target.value)
                      }
                      className={inputBaseClass(false)}
                    />
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="enquiry-consent"
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) =>
                          handleFieldChange("consent", e.target.checked)
                        }
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={
                          errors.consent ? "err-consent" : undefined
                        }
                        className="mt-1 h-4 w-4 rounded border-slate-300 text-navy-primary accent-navy-primary focus:ring-gold"
                      />
                      <span className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                        I understand that{" "}
                        <strong className="text-navy-primary">
                          Perfect Edulink Pvt. Ltd.
                        </strong>{" "}
                        provides loan consultancy and application assistance,
                        that final loan approval and terms are decided by the
                        respective lender, and that submitting will send my
                        enquiry details directly to{" "}
                        <strong className="text-navy-primary">
                          {TARGET_ENQUIRY_EMAIL}
                        </strong>
                        . <span className="text-red-600">*</span>
                      </span>
                    </label>
                    {errors.consent && (
                      <p
                        id="err-consent"
                        className="mt-1.5 text-xs font-medium text-red-600"
                      >
                        {errors.consent}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-xs text-ink-muted">
                  Fields marked with <span className="text-red-600">*</span> are
                  required. Submissions are emailed directly to{" "}
                  <strong className="text-navy-primary">
                    {TARGET_ENQUIRY_EMAIL}
                  </strong>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark disabled:opacity-60 disabled:cursor-not-allowed px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_10px_28px_rgba(16,35,63,0.18)] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
                >
                  <Send
                    className="w-4 h-4 text-gold-light"
                    aria-hidden="true"
                  />
                  <span>{submitting ? "Submitting..." : "Submit"}</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
