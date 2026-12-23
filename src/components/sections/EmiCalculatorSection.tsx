"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Download, Info, RotateCcw } from "lucide-react";
import {
  calculateReducingBalanceEmi,
  formatINR,
  formatIndianCompact,
  type MoratoriumMode,
} from "@/lib/emi";
import { downloadRepaymentSchedulePdf } from "@/lib/repaymentPdf";
import { SectionHeading } from "@/components/SectionHeading";

interface EmiCalculatorSectionProps {
  initialAmount?: number;
  initialRate?: number;
  initialTenureYears?: number;
  compact?: boolean;
}

const MIN_AMOUNT = 50000;
const MAX_AMOUNT = 50000000;
const MIN_RATE = 0;
const MAX_RATE = 24;
const MIN_MONTHS = 6;
const MAX_MONTHS = 360;
const MIN_MORATORIUM = 0;
const MAX_MORATORIUM = 48;

export function EmiCalculatorSection({
  initialAmount = 1500000,
  initialRate = 9.5,
  initialTenureYears = 5,
  compact = false,
}: EmiCalculatorSectionProps) {
  const [amountInput, setAmountInput] = useState<string>(String(initialAmount));
  const [rateInput, setRateInput] = useState<string>(String(initialRate));
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  const [tenureInput, setTenureInput] = useState<string>(
    String(initialTenureYears)
  );
  const [moratoriumInput, setMoratoriumInput] = useState<string>("0");
  const [moratoriumMode, setMoratoriumMode] =
    useState<MoratoriumMode>("capitalize");
  const [partialPayInput, setPartialPayInput] = useState<string>("0");
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const parsedAmount = Number(amountInput);
  const parsedRate = Number(rateInput);
  const parsedTenure = Number(tenureInput);
  const parsedMoratorium = Number(moratoriumInput);
  const parsedPartialPay = Number(partialPayInput);

  const tenureMonths =
    tenureUnit === "years" ? parsedTenure * 12 : parsedTenure;

  const amountValid =
    amountInput.trim() !== "" &&
    Number.isFinite(parsedAmount) &&
    parsedAmount >= MIN_AMOUNT &&
    parsedAmount <= MAX_AMOUNT;

  const rateValid =
    rateInput.trim() !== "" &&
    Number.isFinite(parsedRate) &&
    parsedRate >= MIN_RATE &&
    parsedRate <= MAX_RATE;

  const tenureValid =
    tenureInput.trim() !== "" &&
    Number.isFinite(parsedTenure) &&
    tenureMonths >= MIN_MONTHS &&
    tenureMonths <= MAX_MONTHS;

  const moratoriumValid =
    moratoriumInput.trim() !== "" &&
    Number.isFinite(parsedMoratorium) &&
    parsedMoratorium >= MIN_MORATORIUM &&
    parsedMoratorium <= MAX_MORATORIUM;

  const maxMoratoriumMonthlyInterest =
    amountValid && rateValid ? (parsedAmount * (parsedRate / 12)) / 100 : 0;

  const maxPartialRounded = Math.round(maxMoratoriumMonthlyInterest);

  const partialPayValid =
    moratoriumMode !== "partial" ||
    (partialPayInput.trim() !== "" &&
      Number.isFinite(parsedPartialPay) &&
      parsedPartialPay >= 0 &&
      parsedPartialPay <= Math.ceil(maxMoratoriumMonthlyInterest));

  const allValid =
    amountValid &&
    rateValid &&
    tenureValid &&
    moratoriumValid &&
    partialPayValid;

  const result = useMemo(() => {
    if (!allValid) {
      return calculateReducingBalanceEmi(0, 0, 0, 0, moratoriumMode, 0);
    }
    return calculateReducingBalanceEmi(
      parsedAmount,
      parsedRate,
      tenureMonths,
      parsedMoratorium,
      moratoriumMode,
      moratoriumMode === "partial" ? parsedPartialPay : 0
    );
  }, [
    allValid,
    parsedAmount,
    parsedRate,
    tenureMonths,
    parsedMoratorium,
    moratoriumMode,
    parsedPartialPay,
  ]);

  const radius = 72;
  const circumference = 2 * Math.PI * radius;
  const principalDash = (result.principalPercentage / 100) * circumference;
  const interestDash = circumference - principalDash;

  const handleUnitSwitch = (nextUnit: "years" | "months") => {
    if (nextUnit === tenureUnit) return;
    if (Number.isFinite(parsedTenure) && parsedTenure > 0) {
      if (nextUnit === "months") {
        setTenureInput(String(Math.round(parsedTenure * 12)));
      } else {
        const yrs = Math.max(1, Math.round((parsedTenure / 12) * 10) / 10);
        setTenureInput(String(yrs));
      }
    } else {
      setTenureInput(nextUnit === "years" ? "5" : "60");
    }
    setTenureUnit(nextUnit);
  };

  const handleMoratoriumModeChange = (nextMode: MoratoriumMode) => {
    setMoratoriumMode(nextMode);
    if (nextMode === "partial") {
      const current = Number(partialPayInput);
      if (
        partialPayInput.trim() === "" ||
        !Number.isFinite(current) ||
        current <= 0 ||
        current > Math.ceil(maxMoratoriumMonthlyInterest)
      ) {
        setPartialPayInput(
          String(Math.round(maxMoratoriumMonthlyInterest * 0.5))
        );
      }
    }
  };

  const handleDownloadSchedulePdf = async () => {
    if (!result.isValid || downloadingPdf) return;
    setDownloadingPdf(true);
    try {
      await downloadRepaymentSchedulePdf({
        principal: parsedAmount,
        annualRatePercent: parsedRate,
        tenureMonths,
        moratoriumMonths: parsedMoratorium,
        moratoriumMode,
        moratoriumMonthlyPaymentInput:
          moratoriumMode === "partial" ? parsedPartialPay : 0,
        result,
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleReset = () => {
    setAmountInput(String(initialAmount));
    setRateInput(String(initialRate));
    setTenureUnit("years");
    setTenureInput(String(initialTenureYears));
    setMoratoriumInput("0");
    setMoratoriumMode("capitalize");
    setPartialPayInput("0");
  };

  const sliderAmount = Number.isFinite(parsedAmount)
    ? Math.min(MAX_AMOUNT, Math.max(MIN_AMOUNT, parsedAmount))
    : MIN_AMOUNT;
  const sliderRate = Number.isFinite(parsedRate)
    ? Math.min(MAX_RATE, Math.max(MIN_RATE, parsedRate))
    : 0;
  const sliderTenure =
    tenureUnit === "years"
      ? Number.isFinite(parsedTenure)
        ? Math.min(30, Math.max(1, parsedTenure))
        : 1
      : Number.isFinite(parsedTenure)
      ? Math.min(MAX_MONTHS, Math.max(MIN_MONTHS, parsedTenure))
      : MIN_MONTHS;
  const sliderMoratorium = Number.isFinite(parsedMoratorium)
    ? Math.min(MAX_MORATORIUM, Math.max(MIN_MORATORIUM, parsedMoratorium))
    : 0;

  const amountPercent =
    ((sliderAmount - MIN_AMOUNT) / (MAX_AMOUNT - MIN_AMOUNT)) * 100;
  const ratePercent = ((sliderRate - MIN_RATE) / (MAX_RATE - MIN_RATE)) * 100;
  const tenureMax = tenureUnit === "years" ? 30 : MAX_MONTHS;
  const tenureMin = tenureUnit === "years" ? 1 : MIN_MONTHS;
  const tenurePercent =
    ((sliderTenure - tenureMin) / (tenureMax - tenureMin)) * 100;
  const moratoriumPercent =
    ((sliderMoratorium - MIN_MORATORIUM) / (MAX_MORATORIUM - MIN_MORATORIUM)) *
    100;
  const sliderPartialMax = Math.max(1, maxPartialRounded);
  const sliderPartialValue = Number.isFinite(parsedPartialPay)
    ? Math.min(sliderPartialMax, Math.max(0, parsedPartialPay))
    : 0;
  const partialPayPercent =
    maxPartialRounded > 0
      ? (sliderPartialValue / sliderPartialMax) * 100
      : 0;

  const activeMoratorium = moratoriumValid && parsedMoratorium > 0;

  return (
    <section
      id="emi-calculator"
      aria-labelledby="emi-calculator-heading"
      className={
        compact
          ? "scroll-mt-28 py-12 bg-transparent"
          : "scroll-mt-28 py-16 sm:py-24 bg-transparent border-t border-navy-primary/10"
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!compact && (
          <SectionHeading
            eyebrow="Financial Planning Tool"
            title="Interactive EMI & Moratorium Calculator"
            subtitle="Estimate your monthly repayment, optional moratorium period interest, and total commitment using the standard reducing-balance EMI formula."
            theme="light"
          />
        )}

        <motion.div
          id="emi-calculator-heading"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className={`${
            compact ? "" : "mt-12"
          } rounded-3xl bg-white/65 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(16,35,63,0.09)] overflow-hidden`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Side: Interactive Controls */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-7 border-b lg:border-b-0 lg:border-r border-slate-200/80">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-navy-primary/5 border border-navy-primary/15 flex items-center justify-center">
                    <Calculator
                      className="w-5 h-5 text-navy-primary"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy-primary">
                      Configure Loan Parameters
                    </h3>
                    <p className="text-xs text-ink-muted">
                      Adjust sliders or type exact values
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-primary hover:text-[#9E7424] transition-colors rounded-lg border border-slate-300/80 bg-white/75 px-3 py-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Loan Amount Control */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="emi-loan-amount"
                    className="text-sm font-semibold text-navy-primary"
                  >
                    Loan Amount (₹)
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-3 py-1.5 focus-within:border-navy-primary focus-within:ring-2 focus-within:ring-navy-primary/15">
                    <span className="text-sm font-semibold text-ink-muted mr-1.5">
                      ₹
                    </span>
                    <input
                      id="emi-loan-amount"
                      type="number"
                      min={MIN_AMOUNT}
                      max={MAX_AMOUNT}
                      step={25000}
                      value={amountInput}
                      onChange={(e) => setAmountInput(e.target.value)}
                      className="w-32 sm:w-36 bg-transparent text-right font-heading text-sm sm:text-base font-bold text-navy-primary focus:outline-none"
                    />
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Loan Amount Slider"
                  min={MIN_AMOUNT}
                  max={MAX_AMOUNT}
                  step={50000}
                  value={sliderAmount}
                  onChange={(e) => setAmountInput(e.target.value)}
                  className="emi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #D6AD60 0%, #D6AD60 ${amountPercent}%, #CBD5E1 ${amountPercent}%, #CBD5E1 100%)`,
                  }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>{formatIndianCompact(MIN_AMOUNT)}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[500000, 1500000, 3500000, 7500000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAmountInput(String(preset))}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          Number(amountInput) === preset
                            ? "bg-navy-primary text-gold-light font-semibold"
                            : "bg-white/75 text-ink-muted border border-slate-200 hover:bg-white hover:text-navy-primary"
                        }`}
                      >
                        {formatIndianCompact(preset)}
                      </button>
                    ))}
                  </div>
                  <span>{formatIndianCompact(MAX_AMOUNT)}</span>
                </div>

                {!amountValid && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    Enter a valid loan amount between {formatINR(MIN_AMOUNT)} and{" "}
                    {formatINR(MAX_AMOUNT)}.
                  </p>
                )}
              </div>

              {/* Annual Interest Rate Control */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="emi-interest-rate"
                    className="text-sm font-semibold text-navy-primary"
                  >
                    Annual Interest Rate (%)
                  </label>
                  <div className="flex items-center rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-3 py-1.5 focus-within:border-navy-primary focus-within:ring-2 focus-within:ring-navy-primary/15">
                    <input
                      id="emi-interest-rate"
                      type="number"
                      min={MIN_RATE}
                      max={MAX_RATE}
                      step={0.1}
                      value={rateInput}
                      onChange={(e) => setRateInput(e.target.value)}
                      className="w-20 bg-transparent text-right font-heading text-sm sm:text-base font-bold text-navy-primary focus:outline-none"
                    />
                    <span className="text-sm font-semibold text-ink-muted ml-1.5">
                      %
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Annual Interest Rate Slider"
                  min={MIN_RATE}
                  max={MAX_RATE}
                  step={0.1}
                  value={sliderRate}
                  onChange={(e) => setRateInput(e.target.value)}
                  className="emi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #D6AD60 0%, #D6AD60 ${ratePercent}%, #CBD5E1 ${ratePercent}%, #CBD5E1 100%)`,
                  }}
                />

                <div className="flex justify-between text-xs text-ink-muted">
                  <span>0% (Zero Interest)</span>
                  <span>12%</span>
                  <span>24%</span>
                </div>

                {!rateValid && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    Enter an interest rate between {MIN_RATE}% and {MAX_RATE}%.
                  </p>
                )}
              </div>

              {/* Loan Tenure Control with Months / Years Toggle */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="emi-tenure"
                      className="text-sm font-semibold text-navy-primary"
                    >
                      Repayment Tenure
                    </label>
                    <div
                      className="inline-flex rounded-lg bg-white/75 border border-slate-200 p-0.5"
                      role="group"
                      aria-label="Tenure unit"
                    >
                      <button
                        type="button"
                        onClick={() => handleUnitSwitch("years")}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          tenureUnit === "years"
                            ? "bg-navy-primary text-white"
                            : "text-ink-muted hover:text-navy-primary"
                        }`}
                      >
                        Years
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUnitSwitch("months")}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                          tenureUnit === "months"
                            ? "bg-navy-primary text-white"
                            : "text-ink-muted hover:text-navy-primary"
                        }`}
                      >
                        Months
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-3 py-1.5 focus-within:border-navy-primary focus-within:ring-2 focus-within:ring-navy-primary/15">
                    <input
                      id="emi-tenure"
                      type="number"
                      min={tenureMin}
                      max={tenureMax}
                      step={tenureUnit === "years" ? 0.5 : 1}
                      value={tenureInput}
                      onChange={(e) => setTenureInput(e.target.value)}
                      className="w-20 bg-transparent text-right font-heading text-sm sm:text-base font-bold text-navy-primary focus:outline-none"
                    />
                    <span className="text-xs font-semibold text-ink-muted ml-1.5 uppercase">
                      {tenureUnit === "years" ? "Yrs" : "Mos"}
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Loan Tenure Slider"
                  min={tenureMin}
                  max={tenureMax}
                  step={tenureUnit === "years" ? 1 : 6}
                  value={sliderTenure}
                  onChange={(e) => setTenureInput(e.target.value)}
                  className="emi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #D6AD60 0%, #D6AD60 ${tenurePercent}%, #CBD5E1 ${tenurePercent}%, #CBD5E1 100%)`,
                  }}
                />

                <div className="flex justify-between text-xs text-ink-muted">
                  <span>{tenureUnit === "years" ? "1 Year" : "6 Months"}</span>
                  <span>
                    {tenureUnit === "years" ? "15 Years" : "180 Months"}
                  </span>
                  <span>
                    {tenureUnit === "years" ? "30 Years" : "360 Months"}
                  </span>
                </div>

                {!tenureValid && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    Tenure must be equivalent to between {MIN_MONTHS} months and{" "}
                    {MAX_MONTHS} months (30 years).
                  </p>
                )}
              </div>

              {/* Moratorium Period Control */}
              <div className="space-y-3 pt-4 border-t border-slate-200/70">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <label
                      htmlFor="emi-moratorium"
                      className="text-sm font-semibold text-navy-primary"
                    >
                      Moratorium Period (Months)
                    </label>
                    <p className="text-[11px] text-ink-muted">
                      Optional study / grace period before full EMI starts
                    </p>
                  </div>

                  <div className="flex items-center rounded-xl border border-slate-300/90 bg-white/85 backdrop-blur-md px-3 py-1.5 focus-within:border-navy-primary focus-within:ring-2 focus-within:ring-navy-primary/15">
                    <input
                      id="emi-moratorium"
                      type="number"
                      min={MIN_MORATORIUM}
                      max={MAX_MORATORIUM}
                      step={1}
                      value={moratoriumInput}
                      onChange={(e) => setMoratoriumInput(e.target.value)}
                      className="w-20 bg-transparent text-right font-heading text-sm sm:text-base font-bold text-navy-primary focus:outline-none"
                    />
                    <span className="text-xs font-semibold text-ink-muted ml-1.5 uppercase">
                      Mos
                    </span>
                  </div>
                </div>

                <input
                  type="range"
                  aria-label="Moratorium Period Slider"
                  min={MIN_MORATORIUM}
                  max={MAX_MORATORIUM}
                  step={1}
                  value={sliderMoratorium}
                  onChange={(e) => setMoratoriumInput(e.target.value)}
                  className="emi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, #D6AD60 0%, #D6AD60 ${moratoriumPercent}%, #CBD5E1 ${moratoriumPercent}%, #CBD5E1 100%)`,
                  }}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>0 Mos (None)</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[0, 6, 12, 24, 36].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMoratoriumInput(String(preset))}
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          Number(moratoriumInput) === preset
                            ? "bg-navy-primary text-gold-light font-semibold"
                            : "bg-white/75 text-ink-muted border border-slate-200 hover:bg-white hover:text-navy-primary"
                        }`}
                      >
                        {preset}m
                      </button>
                    ))}
                  </div>
                  <span>48 Mos</span>
                </div>

                {/* Moratorium Interest Payment Options (Always visible below Moratorium Period) */}
                <div className="rounded-2xl bg-white/75 border border-slate-200 p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-navy-primary">
                      Interest Payment During Moratorium
                    </p>
                    {maxPartialRounded > 0 && (
                      <span className="text-[11px] font-medium text-ink-muted">
                        Full monthly interest: {formatINR(maxPartialRounded)}/mo
                      </span>
                    )}
                  </div>

                  <div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2"
                    role="group"
                    aria-label="Moratorium interest treatment"
                  >
                    <button
                      type="button"
                      onClick={() => handleMoratoriumModeChange("capitalize")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold text-left border transition-colors cursor-pointer ${
                        moratoriumMode === "capitalize"
                          ? "bg-navy-primary text-white border-navy-primary"
                          : "bg-white/80 text-navy-primary border-slate-200 hover:border-gold"
                      }`}
                    >
                      <span className="block">Add to Principal</span>
                      <span
                        className={`text-[10px] font-normal ${
                          moratoriumMode === "capitalize"
                            ? "text-gold-light"
                            : "text-ink-muted"
                        }`}
                      >
                        Pay ₹0 during moratorium
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoratoriumModeChange("pay_monthly")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold text-left border transition-colors cursor-pointer ${
                        moratoriumMode === "pay_monthly"
                          ? "bg-navy-primary text-white border-navy-primary"
                          : "bg-white/80 text-navy-primary border-slate-200 hover:border-gold"
                      }`}
                    >
                      <span className="block">Pay Full Interest</span>
                      <span
                        className={`text-[10px] font-normal ${
                          moratoriumMode === "pay_monthly"
                            ? "text-gold-light"
                            : "text-ink-muted"
                        }`}
                      >
                        Keep principal unchanged
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleMoratoriumModeChange("partial")}
                      className={`rounded-xl px-3 py-2 text-xs font-semibold text-left border transition-colors cursor-pointer ${
                        moratoriumMode === "partial"
                          ? "bg-navy-primary text-white border-navy-primary"
                          : "bg-white/80 text-navy-primary border-slate-200 hover:border-gold"
                      }`}
                    >
                      <span className="block">Pay Partial Interest</span>
                      <span
                        className={`text-[10px] font-normal ${
                          moratoriumMode === "partial"
                            ? "text-gold-light"
                            : "text-ink-muted"
                        }`}
                      >
                        Custom ₹/mo payment
                      </span>
                    </button>
                  </div>

                  {moratoriumMode === "partial" && (
                    <div className="rounded-xl bg-surface-bg/90 border border-slate-200/90 p-3 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="emi-moratorium-partial"
                          className="text-xs font-semibold text-navy-primary"
                        >
                          Monthly Interest Payment (₹)
                        </label>
                        <div className="flex items-center rounded-lg border border-slate-300 bg-white px-2.5 py-1 focus-within:border-navy-primary focus-within:ring-2 focus-within:ring-navy-primary/15">
                          <span className="text-xs font-semibold text-ink-muted mr-1">
                            ₹
                          </span>
                          <input
                            id="emi-moratorium-partial"
                            type="number"
                            min={0}
                            max={maxPartialRounded}
                            step={500}
                            value={partialPayInput}
                            onChange={(e) => setPartialPayInput(e.target.value)}
                            className="w-24 bg-transparent text-right font-heading text-xs sm:text-sm font-bold text-navy-primary focus:outline-none"
                          />
                          <span className="text-[11px] font-medium text-ink-muted ml-1">
                            /mo
                          </span>
                        </div>
                      </div>

                      <input
                        type="range"
                        aria-label="Partial Monthly Moratorium Interest Slider"
                        min={0}
                        max={sliderPartialMax}
                        step={Math.max(100, Math.round(sliderPartialMax / 50))}
                        disabled={maxPartialRounded <= 0}
                        value={sliderPartialValue}
                        onChange={(e) => setPartialPayInput(e.target.value)}
                        className="emi-slider w-full"
                        style={{
                          background: `linear-gradient(to right, #D6AD60 0%, #D6AD60 ${partialPayPercent}%, #CBD5E1 ${partialPayPercent}%, #CBD5E1 100%)`,
                        }}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted">
                        <div className="flex flex-wrap gap-1.5">
                          {[25, 50, 75].map((pct) => {
                            const presetVal = Math.round(
                              (maxMoratoriumMonthlyInterest * pct) / 100
                            );
                            const isActive =
                              Math.abs(parsedPartialPay - presetVal) <= 5;
                            return (
                              <button
                                key={pct}
                                type="button"
                                disabled={maxPartialRounded <= 0}
                                onClick={() =>
                                  setPartialPayInput(String(presetVal))
                                }
                                className={`rounded-md px-2 py-0.5 font-medium transition-colors cursor-pointer disabled:opacity-50 ${
                                  isActive
                                    ? "bg-navy-primary text-gold-light font-semibold"
                                    : "bg-white text-ink-muted border border-slate-200 hover:text-navy-primary"
                                }`}
                              >
                                {pct}%
                              </button>
                            );
                          })}
                        </div>
                        <span>
                          Month 1 capitalized:{" "}
                          <strong className="text-navy-primary">
                            {formatINR(
                              Math.max(
                                0,
                                maxMoratoriumMonthlyInterest - sliderPartialValue
                              )
                            )}
                          </strong>{" "}
                          (compounded monthly)
                        </span>
                      </div>

                      {!partialPayValid && (
                        <p className="text-xs font-medium text-red-600" role="alert">
                          Enter a monthly interest payment between ₹0 and{" "}
                          {formatINR(Math.ceil(maxMoratoriumMonthlyInterest))}.
                        </p>
                      )}
                    </div>
                  )}

                  {!activeMoratorium && (
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-ink-muted pt-0.5">
                      <span>
                        Moratorium is currently 0 months. Set 6m–48m above to
                        include moratorium payments in EMI &amp; PDF schedule.
                      </span>
                      <button
                        type="button"
                        onClick={() => setMoratoriumInput("12")}
                        className="rounded-md bg-navy-primary/10 px-2 py-0.5 font-semibold text-navy-primary hover:bg-navy-primary hover:text-white transition-colors cursor-pointer"
                      >
                        Apply 12m
                      </button>
                    </div>
                  )}
                </div>

                {!moratoriumValid && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    Enter a moratorium period between {MIN_MORATORIUM} and{" "}
                    {MAX_MORATORIUM} months.
                  </p>
                )}
              </div>
            </div>

            {/* Right Side: Live Results & Principal vs Interest Donut */}
            <div className="lg:col-span-5 bg-navy-dark/92 backdrop-blur-xl text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                  Estimated Repayment Summary
                </p>

                {/* Monthly EMI Highlight */}
                <div className="mt-4 rounded-2xl bg-white/[0.08] backdrop-blur-md border border-gold/35 p-5">
                  <p className="text-xs text-slate-300">
                    {activeMoratorium
                      ? "Monthly EMI (After Moratorium)"
                      : "Monthly EMI"}
                  </p>
                  <p
                    data-testid="emi-monthly-value"
                    className="mt-1 font-heading text-3xl sm:text-4xl font-extrabold text-gold-light tracking-tight"
                  >
                    {result.isValid ? formatINR(result.monthlyEmi) : "—"}
                  </p>
                  {result.isValid && (
                    <p className="mt-1 text-xs text-slate-400">
                      For {Math.round(tenureMonths)} monthly installments at{" "}
                      {parsedRate}% p.a.
                      {activeMoratorium
                        ? ` after ${Math.round(parsedMoratorium)}m moratorium`
                        : ""}
                    </p>
                  )}
                </div>

                {/* Moratorium Breakdown Box when active */}
                {result.isValid && activeMoratorium && (
                  <div className="mt-4 rounded-2xl bg-white/5 border border-gold/25 p-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">
                        Moratorium Period Interest ({Math.round(parsedMoratorium)}m)
                      </span>
                      <span className="font-semibold text-gold-light">
                        {formatINR(result.moratoriumTotalInterest)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">
                        Interest Paid During Moratorium
                      </span>
                      <span className="font-semibold text-white">
                        {result.moratoriumMonthlyPayment > 0
                          ? `${formatINR(result.moratoriumMonthlyPayment)}/mo`
                          : "₹0/mo"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300">
                        Adjusted Principal on EMI Start
                      </span>
                      <span className="font-semibold text-white">
                        {formatINR(result.adjustedPrincipal)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Principal vs Interest Donut Chart */}
                <div className="mt-6 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
                  <div className="relative w-44 h-44 shrink-0">
                    <svg
                      viewBox="0 0 180 180"
                      className="w-full h-full -rotate-90"
                      role="img"
                      aria-label={`Principal ${result.principalPercentage.toFixed(
                        1
                      )}% versus Interest ${result.interestPercentage.toFixed(
                        1
                      )}% breakdown`}
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="transparent"
                        stroke="#1A355B"
                        strokeWidth="18"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="transparent"
                        stroke="#FFFFFF"
                        strokeWidth="18"
                        strokeDasharray={`${principalDash} ${circumference}`}
                        strokeLinecap="butt"
                        className="transition-all duration-300"
                      />
                      {interestDash > 0.5 && (
                        <circle
                          cx="90"
                          cy="90"
                          r={radius}
                          fill="transparent"
                          stroke="#D6AD60"
                          strokeWidth="18"
                          strokeDasharray={`${interestDash} ${circumference}`}
                          strokeDashoffset={-principalDash}
                          strokeLinecap="butt"
                          className="transition-all duration-300"
                        />
                      )}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                      <span className="text-[11px] text-slate-300">
                        Total Payable
                      </span>
                      <span className="font-heading text-sm font-bold text-white mt-0.5 px-2">
                        {result.isValid
                          ? formatIndianCompact(result.totalPayment)
                          : "—"}
                      </span>
                    </div>
                  </div>

                  {/* Breakdown Legend & Exact Figures */}
                  <div className="w-full space-y-3.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-slate-200">
                        <span className="w-3 h-3 rounded-sm bg-white shrink-0" />
                        <span>Original Principal</span>
                      </span>
                      <span className="font-semibold text-white">
                        {result.isValid ? formatINR(parsedAmount) : "—"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-slate-200">
                        <span className="w-3 h-3 rounded-sm bg-gold shrink-0" />
                        <span>Total Interest Payable</span>
                      </span>
                      <span className="font-semibold text-gold-light">
                        {result.isValid ? formatINR(result.totalInterest) : "—"}
                      </span>
                    </div>

                    <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-3">
                      <span className="text-slate-300 font-medium">
                        Total Repayment
                      </span>
                      <span className="font-heading font-bold text-white">
                        {result.isValid ? formatINR(result.totalPayment) : "—"}
                      </span>
                    </div>

                    <div className="pt-1">
                      <div className="h-2 w-full rounded-full overflow-hidden bg-white/10 flex">
                        <div
                          className="bg-white transition-all duration-300"
                          style={{ width: `${result.principalPercentage}%` }}
                        />
                        <div
                          className="bg-gold transition-all duration-300"
                          style={{ width: `${result.interestPercentage}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400 mt-1.5">
                        <span>
                          Principal {result.principalPercentage.toFixed(1)}%
                        </span>
                        <span>
                          Interest {result.interestPercentage.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10">
                <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
                  <Info
                    className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Indicative estimates only using standard reducing-balance
                    computation (with monthly compounding on unpaid balance
                    during optional moratorium). Actual EMIs, moratorium terms,
                    and rates are determined by the respective lender.
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => void handleDownloadSchedulePdf()}
                  disabled={!result.isValid || downloadingPdf}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy-dark hover:bg-gold-light disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {downloadingPdf
                      ? "Generating PDF..."
                      : "Download Repayment Schedule"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
