import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing the use of the Perfect Edulink Pvt. Ltd. loan consultancy website.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-26 sm:pt-28">
      <section className="bg-navy-dark text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Legal &amp; Governance
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2">
            Terms and Conditions
          </h1>
          <p className="text-sm text-slate-300 mt-2">
            {COMPANY_INFO.fullName} &middot; Template Terms (Update with final
            legal counsel review before production launch)
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base leading-relaxed text-ink-muted">
          <div>
            <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
              1. Nature of Services
            </h2>
            <p>{COMPANY_INFO.disclaimer}</p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
              2. No Guarantee of Approval or Rates
            </h2>
            <p>
              Nothing on this website constitutes a loan offer, sanction letter,
              guaranteed approval, or binding interest rate commitment. All
              credit underwriting, document verification, interest rates, fees,
              and disbursement decisions are made independently by the
              respective lending institution.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
              3. Indicative EMI Calculator
            </h2>
            <p>
              The EMI Calculator provided on this website uses the standard
              reducing-balance formula for educational and budgeting estimates
              only. Actual monthly installments, tenure structures, and charges
              may vary based on lender policies.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-xl font-bold text-navy-primary mb-2">
              4. Accuracy of User Information
            </h2>
            <p>
              Users submitting loan enquiries agree to provide accurate basic
              contact and financial requirement information and to refrain from
              entering sensitive government IDs or banking credentials on the
              initial web form.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
