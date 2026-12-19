import type { WhyChooseItem, ProcessStep, FaqItem, TestimonialItem } from "@/types";

export interface BankTickerItem {
  name: string;
  category: "Public Bank" | "Private Bank" | "NBFC / Specialist";
}

/**
 * Editable list of banks & financial institutions shown in the live ticker bar below the menubar.
 * Note: Displayed purely as an indicative banking landscape (not official partnership claims).
 */
export const BANK_TICKER_ITEMS: BankTickerItem[] = [
  { name: "State Bank of India (SBI)", category: "Public Bank" },
  { name: "HDFC Bank", category: "Private Bank" },
  { name: "ICICI Bank", category: "Private Bank" },
  { name: "Axis Bank", category: "Private Bank" },
  { name: "Kotak Mahindra Bank", category: "Private Bank" },
  { name: "Punjab National Bank (PNB)", category: "Public Bank" },
  { name: "Bank of Baroda", category: "Public Bank" },
  { name: "Canara Bank", category: "Public Bank" },
  { name: "Union Bank of India", category: "Public Bank" },
  { name: "IDFC FIRST Bank", category: "Private Bank" },
  { name: "IndusInd Bank", category: "Private Bank" },
  { name: "Yes Bank", category: "Private Bank" },
  { name: "Bajaj Finserv", category: "NBFC / Specialist" },
  { name: "Tata Capital", category: "NBFC / Specialist" },
  { name: "HDFC Credila", category: "NBFC / Specialist" },
  { name: "Avanse Financial", category: "NBFC / Specialist" },
  { name: "Auxilo Finserve", category: "NBFC / Specialist" },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "personalized-guidance",
    title: "Personalized Loan Guidance",
    description:
      "Every financial profile is unique. We take time to understand your requirement, income structure, and repayment comfort before suggesting relevant categories.",
    iconName: "compass",
  },
  {
    id: "documentation-assistance",
    title: "Assistance with Documentation",
    description:
      "Incomplete paperwork often delays reviews. We provide clear checklists and help you organize your documents properly before submission.",
    iconName: "fileCheck",
  },
  {
    id: "multiple-categories",
    title: "Multiple Loan Categories",
    description:
      "From education and home loans to mortgage and agriculture solutions, explore guidance across four focused financing categories in one place.",
    iconName: "grid",
  },
  {
    id: "transparent-communication",
    title: "Transparent Communication",
    description:
      "No exaggerated promises or hidden claims. We explain typical lender procedures, timelines, and eligibility considerations honestly from day one.",
    iconName: "messageSquare",
  },
  {
    id: "customer-focused",
    title: "Customer-Focused Approach",
    description:
      "Our role is to simplify complex loan terminology and support your comfort—respecting your privacy, preferences, and decision-making pace.",
    iconName: "heartHandshake",
  },
  {
    id: "application-assistance",
    title: "Application Process Assistance",
    description:
      "From initial enquiry and form preparation to structured application follow-up, we stay responsive throughout your submission journey.",
    iconName: "clipboardCheck",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Share Your Requirements",
    description:
      "Submit your basic enquiry details—loan category, approximate amount, and preferred contact method—without sharing sensitive banking credentials.",
    detail: "Quick initial enquiry",
  },
  {
    step: 2,
    title: "Discuss Suitable Loan Options",
    description:
      "Our consultancy team connects with you to understand your goals, repayment comfort, and general eligibility considerations across relevant categories.",
    detail: "One-on-one consultation",
  },
  {
    step: 3,
    title: "Documentation Assistance",
    description:
      "Receive a structured, category-specific document checklist and support in organizing your application file accurately prior to lender submission.",
    detail: "Organized paperwork",
  },
  {
    step: 4,
    title: "Application Follow-Up",
    description:
      "We assist with tracking your application progress and keeping communication clear while the respective lender completes verification and final review.",
    detail: "Dedicated coordination",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-does-consultancy-do",
    question: "What does a loan consultancy do?",
    answer:
      "A loan consultancy like Perfect Edulink Pvt. Ltd. guides borrowers through the loan discovery, preparation, and application process. We help you understand suitable loan categories, organize required documentation, plan indicative EMIs, and follow up on applications. We act as an advisory and assistance partner rather than a direct bank or lender.",
  },
  {
    id: "which-loan-services",
    question: "Which loan services are available?",
    answer:
      "We offer consultancy and application assistance across four focused categories: Education Loan, Home Loan, Mortgage Loan, and Agriculture Loan.",
  },
  {
    id: "what-documents-required",
    question: "What documents may be required?",
    answer:
      "Document requirements depend on the loan category, applicant profile (salaried, self-employed, or business entity), and the respective lender's policy. Typically, lenders ask for identity and address proof, income proof (salary slips, Form 16, or ITRs), recent bank statements, and asset or property papers where applicable. Note: Never share Aadhaar, PAN, or banking passwords on our initial website enquiry form.",
  },
  {
    id: "how-to-calculate-emi",
    question: "How can I calculate my EMI?",
    answer:
      "You can use the interactive EMI Calculator right on our website. Simply adjust the Loan Amount (in ₹), Annual Interest Rate (%), and Loan Tenure (in Months or Years) using the sliders or input boxes to view your estimated Monthly EMI, Total Interest Payable, and Total Repayment Amount in real time.",
  },
  {
    id: "how-process-works",
    question: "How does the loan application process work?",
    answer:
      "Our process follows four straightforward steps: (1) Share your basic requirements via our enquiry form, (2) Discuss suitable loan options with our team, (3) Prepare and organize your documentation with our checklist assistance, and (4) Benefit from structured application follow-up while the lender completes verification.",
  },
  {
    id: "is-approval-guaranteed",
    question: "Is loan approval guaranteed?",
    answer:
      "No. Perfect Edulink Pvt. Ltd. does not guarantee loan approval, specific interest rates, or fixed sanction amounts. Final credit assessment, eligibility verification, interest rates, terms, and disbursement decisions are made solely by the respective bank or financial institution.",
  },
  {
    id: "how-to-contact",
    question: "How can I contact Perfect Edulink Pvt. Ltd.?",
    answer:
      "You can submit an enquiry through our Apply Now form (sent directly to our Surat Head Office WhatsApp at +91 97230 74141), write to us at loans@perfectedulinkpvtltd.com or perfectloansolution3@gmail.com, or call +91 97230 74141 / +91 63532 79848 (Surat HQ) or +91 63556 45587 (Ahmedabad Branch).",
  },
];

export const TESTIMONIALS_DEMO: TestimonialItem[] = [
  {
    id: "demo-1",
    name: "[Client Name Placeholder 1]",
    roleOrCity: "Home Loan Enquiry · [City Placeholder]",
    loanCategory: "Home Loan",
    quote:
      "[Illustrative Demo Testimonial] The team helped organize our property and income checklist clearly before submission, making the entire documentation process calm and well-structured.",
    isDemoPlaceholder: true,
  },
  {
    id: "demo-2",
    name: "[Client Name Placeholder 2]",
    roleOrCity: "Property Owner · [City Placeholder]",
    loanCategory: "Mortgage Loan",
    quote:
      "[Illustrative Demo Testimonial] Having transparent explanations of property valuation and title documentation saved us multiple back-and-forth visits.",
    isDemoPlaceholder: true,
  },
  {
    id: "demo-3",
    name: "[Client Name Placeholder 3]",
    roleOrCity: "Parent Co-Applicant · [City Placeholder]",
    loanCategory: "Education Loan",
    quote:
      "[Illustrative Demo Testimonial] From calculating estimated EMIs to lining up academic fee schedules on time, the guidance stayed patient and informative throughout.",
    isDemoPlaceholder: true,
  },
  {
    id: "demo-4",
    name: "[Client Name Placeholder 4]",
    roleOrCity: "Agri-Enterprise Enquiry · [City Placeholder]",
    loanCategory: "Agriculture Loan",
    quote:
      "[Illustrative Demo Testimonial] Clear communication without unrealistic promises—every step of our agricultural equipment enquiry was handled professionally and courteously.",
    isDemoPlaceholder: true,
  },
];
