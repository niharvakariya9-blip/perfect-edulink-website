import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Perfect Edulink Pvt. Ltd. website and loan consultancy enquiry forms.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      <section className="bg-transparent text-navy-primary py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-9 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Legal &amp; Governance
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2 text-navy-primary">
              Privacy Policy
            </h1>
            <p className="text-sm text-ink-muted mt-2">
              {COMPANY_INFO.fullName} &middot; Template Policy (Update with final
              legal counsel review before production launch)
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16 pt-2 bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)] space-y-8 text-sm sm:text-base leading-relaxed text-ink-muted">
            <div>
              <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
                1. Overview
              </h2>
              <p>
                Perfect Edulink Pvt. Ltd. respects your privacy. This Privacy Policy
                explains what basic contact and enquiry information may be
                requested when you interact with our loan consultancy website.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
                2. Initial Enquiry Information &amp; Sensitive Data Notice
              </h2>
              <p>
                Our initial online enquiry forms are designed to collect only
                basic contact details (such as name, mobile number, email address,
                city, state) and general loan preferences (category, approximate
                amount, employment type, monthly income). We explicitly advise
                users <strong className="text-navy-primary">not</strong> to enter Aadhaar numbers, PAN numbers,
                bank account credentials, card details, or passwords on initial
                website forms.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
                3. Frontend Demonstration Status
              </h2>
              <p>
                In the current Phase 1 frontend release, form submissions are
                validated locally in your browser for demonstration purposes only.
                No personal information entered into forms on this frontend
                preview is transmitted to or stored on a backend server.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
                4. Purpose of Consultation Data (When Connected)
              </h2>
              <p>
                Once live enquiry handling is enabled by {COMPANY_INFO.fullName},
                submitted information will be used solely to respond to your loan
                consultation request, guide you on relevant loan categories, and
                assist with documentation readiness.
              </p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
                5. Contact
              </h2>
              <p>
                For privacy-related queries, please reach out using the official
                contact details listed on our Contact section:{" "}
                <span className="font-semibold text-navy-primary">
                  {COMPANY_INFO.contact.emailDisplay}
                </span>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
