import {
  generateRepaymentSchedule,
  type EmiCalculationResult,
  type MoratoriumMode,
} from "@/lib/emi";

interface RepaymentPdfInput {
  principal: number;
  annualRatePercent: number;
  tenureMonths: number;
  moratoriumMonths: number;
  moratoriumMode: MoratoriumMode;
  moratoriumMonthlyPaymentInput?: number;
  result: EmiCalculationResult;
}

function formatPdfINR(amount: number): string {
  if (!Number.isFinite(amount)) return "Rs. 0";
  const rounded = Math.round(amount);
  return `Rs. ${new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(rounded)}`;
}

export async function downloadRepaymentSchedulePdf({
  principal,
  annualRatePercent,
  tenureMonths,
  moratoriumMonths,
  moratoriumMode,
  moratoriumMonthlyPaymentInput,
  result,
}: RepaymentPdfInput): Promise<void> {
  if (!result.isValid) return;

  const schedule = generateRepaymentSchedule(
    principal,
    annualRatePercent,
    tenureMonths,
    moratoriumMonths,
    moratoriumMode,
    moratoriumMonthlyPaymentInput ?? result.moratoriumMonthlyPayment
  );
  if (schedule.length === 0) return;

  const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const monthsRounded = Math.max(1, Math.round(tenureMonths));
  const morRounded = Math.max(0, Math.round(moratoriumMonths));

  // Header Banner (Navy & Gold)
  doc.setFillColor(16, 35, 63);
  doc.rect(0, 0, pageWidth, 30, "F");
  doc.setFillColor(214, 173, 96);
  doc.rect(0, 29, pageWidth, 1.5, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("PERFECT EDULINK PVT. LTD.", 14, 13);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(240, 217, 165);
  doc.text("Indicative Loan Repayment Schedule", 14, 20);

  doc.setFontSize(8.2);
  doc.setTextColor(226, 232, 240);
  doc.text("Surat HQ: +91 97230 74141  |  Ahmedabad: +91 63556 45587", pageWidth - 14, 13, {
    align: "right",
  });
  doc.text(
    `Generated: ${new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })}`,
    pageWidth - 14,
    20,
    { align: "right" }
  );

  // Loan Summary Card
  const summaryBoxHeight = morRounded > 0 ? 41 : 34;
  doc.setFillColor(247, 249, 252);
  doc.setDrawColor(214, 173, 96);
  doc.setLineWidth(0.35);
  doc.roundedRect(14, 36, pageWidth - 28, summaryBoxHeight, 2.5, 2.5, "FD");

  const moratoriumLabel =
    morRounded === 0
      ? "None (0 Months)"
      : moratoriumMode === "capitalize"
      ? `${morRounded} Mos (Add to Principal)`
      : moratoriumMode === "pay_monthly"
      ? `${morRounded} Mos (Pay Full Interest)`
      : `${morRounded} Mos (Pay Partial Interest)`;

  const summaryRows: Array<[string, string, string, string]> = [
    [
      "Loan Amount:",
      formatPdfINR(principal),
      "Monthly EMI:",
      formatPdfINR(result.monthlyEmi),
    ],
    [
      "Interest Rate:",
      `${annualRatePercent}% p.a.`,
      "Total Interest Payable:",
      formatPdfINR(result.totalInterest),
    ],
    [
      "Repayment Tenure:",
      `${monthsRounded} Months (${(monthsRounded / 12).toFixed(1).replace(/\.0$/, "")} Yrs)`,
      "Total Repayment:",
      formatPdfINR(result.totalPayment),
    ],
    ["Moratorium Period:", moratoriumLabel, "Email:", "loans@perfectedulinkpvtltd.com"],
  ];

  if (morRounded > 0) {
    summaryRows.push([
      "Moratorium Pay/Mo:",
      formatPdfINR(result.moratoriumMonthlyPayment),
      "Added to Principal:",
      formatPdfINR(result.moratoriumCapitalizedInterest),
    ]);
  }

  let yPos = 43.5;
  summaryRows.forEach(([k1, v1, k2, v2]) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(100, 116, 139);
    doc.text(k1, 18, yPos);
    doc.text(k2, 108, yPos);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(16, 35, 63);
    doc.text(v1, 50, yPos);
    doc.text(v2, pageWidth - 18, yPos, { align: "right" });
    yPos += 7;
  });

  // Month-by-Month Schedule Table
  autoTable(doc, {
    startY: morRounded > 0 ? 82 : 75,
    head: [
      [
        "Month",
        "Phase",
        "Opening Balance",
        "Payment / EMI",
        "Principal",
        "Interest",
        "Closing Balance",
      ],
    ],
    body: schedule.map((row) => [
      row.monthLabel,
      row.phase,
      formatPdfINR(row.openingBalance),
      formatPdfINR(row.payment),
      formatPdfINR(row.principalPaid),
      formatPdfINR(row.interestPaid),
      formatPdfINR(row.closingBalance),
    ]),
    styles: {
      font: "helvetica",
      fontSize: 8.2,
      cellPadding: 2.3,
      textColor: [32, 43, 60],
      lineColor: [226, 232, 240],
      lineWidth: 0.15,
    },
    headStyles: {
      fillColor: [16, 35, 63],
      textColor: [240, 217, 165],
      fontStyle: "bold",
      halign: "center",
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252],
    },
    columnStyles: {
      0: { halign: "center", cellWidth: 16 },
      1: { halign: "center", cellWidth: 23 },
      2: { halign: "right" },
      3: { halign: "right" },
      4: { halign: "right" },
      5: { halign: "right" },
      6: { halign: "right" },
    },
    margin: { left: 14, right: 14, bottom: 20 },
    didDrawPage: () => {
      const pageNum = doc.getNumberOfPages();
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(
        "Indicative reducing-balance schedule only. Final approval, interest rates, and terms remain subject to the respective lender.",
        14,
        pageHeight - 10
      );
      doc.text(`Page ${pageNum}`, pageWidth - 14, pageHeight - 10, {
        align: "right",
      });
    },
  });

  // Update footer with total page count on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFillColor(255, 255, 255);
    doc.rect(pageWidth - 36, pageHeight - 14, 24, 6, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`Page ${p} of ${totalPages}`, pageWidth - 14, pageHeight - 10, {
      align: "right",
    });
  }

  doc.save("Perfect-Edulink-Repayment-Schedule.pdf");
}
