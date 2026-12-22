import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing the use of the Perfect Edulink Pvt. Ltd. loan consultancy website.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      <section className="bg-transparent text-navy-primary py-10 sm:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 p-7 sm:p-9 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424]">
              Legal &amp; Governance
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold mt-2 text-navy-primary">
              Terms and Conditions
            </h1>
            <p className="text-sm text-ink-muted mt-2">
              {COMPANY_INFO.fullName} &middot; Template Terms (Update with final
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
        </div>
      </section>
    </div>
  );
}
