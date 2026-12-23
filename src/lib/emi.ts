export type MoratoriumMode = "capitalize" | "pay_monthly";

export interface EmiCalculationResult {
  monthlyEmi: number;
  moratoriumMonthlyInterest: number;
  moratoriumTotalInterest: number;
  adjustedPrincipal: number;
  totalInterest: number;
  totalPayment: number;
  principalPercentage: number;
  interestPercentage: number;
  isValid: boolean;
}

export interface RepaymentScheduleRow {
  monthLabel: string;
  phase: "Moratorium" | "EMI";
  openingBalance: number;
  payment: number;
  principalPaid: number;
  interestPaid: number;
  closingBalance: number;
}

/**
 * Standard reducing-balance EMI calculation with optional moratorium period support.
 * - "capitalize": simple interest accrued during moratorium is added to principal before EMI begins.
 * - "pay_monthly": simple interest is paid monthly during moratorium, keeping repayment principal unchanged.
 * Handles zero-interest (EMI = P / n) and invalid inputs safely.
 */
export function calculateReducingBalanceEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
  moratoriumMonths = 0,
  moratoriumMode: MoratoriumMode = "capitalize"
): EmiCalculationResult {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(tenureMonths) ||
    !Number.isFinite(moratoriumMonths) ||
    principal <= 0 ||
    annualRatePercent < 0 ||
    tenureMonths <= 0 ||
    moratoriumMonths < 0
  ) {
    return {
      monthlyEmi: 0,
      moratoriumMonthlyInterest: 0,
      moratoriumTotalInterest: 0,
      adjustedPrincipal: 0,
      totalInterest: 0,
      totalPayment: 0,
      principalPercentage: 100,
      interestPercentage: 0,
      isValid: false,
    };
  }

  const months = Math.max(1, Math.round(tenureMonths));
  const morMonths = Math.max(0, Math.round(moratoriumMonths));

  if (annualRatePercent === 0) {
    const monthlyEmi = principal / months;
    return {
      monthlyEmi,
      moratoriumMonthlyInterest: 0,
      moratoriumTotalInterest: 0,
      adjustedPrincipal: principal,
      totalInterest: 0,
      totalPayment: principal,
      principalPercentage: 100,
      interestPercentage: 0,
      isValid: true,
    };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  const moratoriumMonthlyInterest = principal * monthlyRate;
  const moratoriumTotalInterest = moratoriumMonthlyInterest * morMonths;

  const adjustedPrincipal =
    moratoriumMode === "capitalize"
      ? principal + moratoriumTotalInterest
      : principal;

  const factor = Math.pow(1 + monthlyRate, months);
  const denominator = factor - 1;

  if (!Number.isFinite(factor) || denominator <= 0) {
    return {
      monthlyEmi: 0,
      moratoriumMonthlyInterest: 0,
      moratoriumTotalInterest: 0,
      adjustedPrincipal: 0,
      totalInterest: 0,
      totalPayment: 0,
      principalPercentage: 100,
      interestPercentage: 0,
      isValid: false,
    };
  }

  const monthlyEmi = (adjustedPrincipal * monthlyRate * factor) / denominator;
  const repaymentTotal = monthlyEmi * months;
  const totalPayment =
    moratoriumMode === "capitalize"
      ? repaymentTotal
      : repaymentTotal + moratoriumTotalInterest;
  const totalInterest = Math.max(0, totalPayment - principal);

  const principalPercentage =
    totalPayment > 0
      ? Math.min(100, Math.max(0, (principal / totalPayment) * 100))
      : 100;
  const interestPercentage = 100 - principalPercentage;

  return {
    monthlyEmi,
    moratoriumMonthlyInterest,
    moratoriumTotalInterest,
    adjustedPrincipal,
    totalInterest,
    totalPayment,
    principalPercentage,
    interestPercentage,
    isValid: true,
  };
}

/**
 * Format numbers in Indian Rupee notation (e.g. ₹10,00,000).
 */
export function formatINR(amount: number, maximumFractionDigits = 0): string {
  if (!Number.isFinite(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits,
  }).format(
    Math.round(amount * Math.pow(10, maximumFractionDigits)) /
      Math.pow(10, maximumFractionDigits)
  );
}

export function formatIndianCompact(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return "₹0";
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, "")} L`;
  }
  return formatINR(amount);
}

/**
 * Generates a full month-by-month repayment schedule matching calculateReducingBalanceEmi.
 */
export function generateRepaymentSchedule(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number,
  moratoriumMonths = 0,
  moratoriumMode: MoratoriumMode = "capitalize"
): RepaymentScheduleRow[] {
  const summary = calculateReducingBalanceEmi(
    principal,
    annualRatePercent,
    tenureMonths,
    moratoriumMonths,
    moratoriumMode
  );
  if (!summary.isValid) return [];

  const months = Math.max(1, Math.round(tenureMonths));
  const morMonths = Math.max(0, Math.round(moratoriumMonths));
  const monthlyRate = annualRatePercent > 0 ? annualRatePercent / 12 / 100 : 0;
  const rows: RepaymentScheduleRow[] = [];

  let balance = principal;

  // Moratorium phase rows (if any)
  for (let m = 1; m <= morMonths; m++) {
    const interestAccrued = principal * monthlyRate;
    if (moratoriumMode === "capitalize") {
      const nextBalance = balance + interestAccrued;
      rows.push({
        monthLabel: `M${m}`,
        phase: "Moratorium",
        openingBalance: balance,
        payment: 0,
        principalPaid: 0,
        interestPaid: interestAccrued,
        closingBalance: nextBalance,
      });
      balance = nextBalance;
    } else {
      rows.push({
        monthLabel: `M${m}`,
        phase: "Moratorium",
        openingBalance: balance,
        payment: interestAccrued,
        principalPaid: 0,
        interestPaid: interestAccrued,
        closingBalance: balance,
      });
    }
  }

  // Standard EMI repayment phase rows
  balance = summary.adjustedPrincipal;
  for (let i = 1; i <= months; i++) {
    const interestComponent = monthlyRate > 0 ? balance * monthlyRate : 0;
    const isLast = i === months;
    const principalComponent = isLast
      ? balance
      : Math.min(balance, Math.max(0, summary.monthlyEmi - interestComponent));
    const payment = isLast
      ? principalComponent + interestComponent
      : summary.monthlyEmi;
    const closingBalance = Math.max(0, balance - principalComponent);

    rows.push({
      monthLabel: String(i),
      phase: "EMI",
      openingBalance: balance,
      payment,
      principalPaid: principalComponent,
      interestPaid: interestComponent,
      closingBalance,
    });

    balance = closingBalance;
  }

  return rows;
}
