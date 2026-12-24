import type { LoanService } from "@/types";

export const LOAN_SERVICES: LoanService[] = [
  {
    slug: "education-loan",
    title: "Education Loan",
    shortTitle: "Education Loan",
    icon: "graduation",
    tagline: "Clarity and support for academic aspirations",
    shortDescription:
      "Assistance for students and families exploring higher education financing for domestic or overseas programs.",
    overview:
      "Planning higher studies involves admission timelines, fee schedules, and co-applicant financial documentation. Perfect Edulink Pvt. Ltd. helps students and parents understand education loan structures, moratorium concepts, and documentation requirements with calm, step-by-step support.",
    whoItHelps: [
      "Students admitted to recognized Indian universities and institutions",
      "Aspirants planning undergraduate or postgraduate studies abroad",
      "Parents or guardians acting as co-applicants seeking clear guidance",
    ],
    consultancySupport: [
      "Discussion of tuition, living expense, and collateral vs. non-collateral norms",
      "Guidance on student and co-applicant documentation checklists",
      "Assistance organizing admission letters and fee structure records",
      "Timely follow-up aligned with academic admission deadlines",
    ],
    indicativeDocuments: [
      "University offer letter and official fee schedule",
      "Academic mark sheets and entrance test scorecards",
      "Student and co-applicant KYC documents (submitted per lender process)",
      "Co-applicant income proof and bank statements",
    ],
    typicalUseCases: [
      "Domestic engineering, management, or medical degrees",
      "International postgraduate & STEM programs",
      "Professional skill certification courses",
      "Tuition and academic living expenses",
    ],
    defaultCalculatorAmount: 1200000,
    defaultCalculatorTenureYears: 7,
    defaultCalculatorRate: 10.25,
  },
  {
    slug: "home-loan",
    title: "Home Loan",
    shortTitle: "Home Loan",
    icon: "home",
    tagline: "Thoughtful assistance for your home ownership journey",
    shortDescription:
      "End-to-end documentation and application assistance for purchasing, constructing, or renovating a residential property.",
    overview:
      "A home loan is a long-term financial commitment that involves property papers, income evaluation, and lender-specific verification stages. Our consultancy walks beside you from initial requirement discussions to application follow-up so every stage stays transparent and organized.",
    whoItHelps: [
      "First-time homebuyers evaluating ready-to-move or under-construction properties",
      "Families planning independent house construction or home extension",
      "Homeowners exploring balance transfer or top-up discussions",
    ],
    consultancySupport: [
      "Structured discussion of loan amount, tenure planning, and EMI comfort",
      "Assistance in organizing both income and property-related paperwork",
      "Coordination support during lender application review stages",
      "Clear communication around standard legal and technical verification steps",
    ],
    indicativeDocuments: [
      "KYC documents as required by the respective lender",
      "Income proof (salary slips, Form 16, or ITR & financial statements)",
      "Bank statements reflecting income and existing obligations",
      "Property title chain, allotment letter, or sale agreement copies",
    ],
    typicalUseCases: [
      "Purchase of a new or resale apartment",
      "Construction on an owned residential plot",
      "Home improvement or structural extension",
      "Existing home loan balance transfer enquiry",
    ],
    defaultCalculatorAmount: 3500000,
    defaultCalculatorTenureYears: 20,
    defaultCalculatorRate: 8.75,
  },
  {
    slug: "mortgage-loan",
    title: "Mortgage Loan",
    shortTitle: "Mortgage Loan",
    icon: "building",
    tagline: "Structured guidance for property-backed financing",
    shortDescription:
      "Consultancy for unlocking capital value against residential or commercial property for personal or business goals.",
    overview:
      "A Mortgage Loan (Loan Against Property) requires careful coordination of property title documents, valuation readiness, and financial records. Perfect Edulink Pvt. Ltd. provides organized consultancy and documentation support so property owners can navigate lender assessments smoothly.",
    whoItHelps: [
      "Residential or commercial property owners seeking larger-ticket capital",
      "Business owners looking for longer-tenure secured financing",
      "Individuals planning major personal, family, or consolidation milestones",
    ],
    consultancySupport: [
      "Initial discussion of property type, ownership structure, and capital needs",
      "Guidance on assembling clean property title and income documentation",
      "Support through lender legal and technical valuation workflows",
      "Transparent communication on expected timelines and verification steps",
    ],
    indicativeDocuments: [
      "Registered sale deed and complete property title chain",
      "Approved building plan and property tax receipts",
      "Applicant / business financial statements and ITRs",
      "KYC documents and bank statements as required by lender",
    ],
    typicalUseCases: [
      "Long-term business expansion capital",
      "Commercial asset or equipment investment",
      "High-value personal or family commitments",
      "Consolidating multiple high-cost obligations",
    ],
    defaultCalculatorAmount: 2500000,
    defaultCalculatorTenureYears: 10,
    defaultCalculatorRate: 10.5,
  },
  {
    slug: "agriculture-loan",
    title: "Agriculture Loan",
    shortTitle: "Agriculture Loan",
    icon: "sprout",
    tagline: "Dedicated guidance for farming & allied rural enterprises",
    shortDescription:
      "Consultancy support for farmers and agri-businesses seeking financing for cultivation, equipment, irrigation, or allied activities.",
    overview:
      "Agricultural and allied financing involves land records, seasonal cultivation cycles, and specific bank or rural credit documentation norms. Perfect Edulink Pvt. Ltd. helps farmers, agri-entrepreneurs, and rural households understand relevant schemes, organize land and income records, and follow through with applications clearly.",
    whoItHelps: [
      "Individual farmers and cultivators planning seasonal or multi-crop operations",
      "Farmers investing in tractors, harvesters, irrigation, or storage facilities",
      "Dairy, poultry, horticulture, and allied agri-enterprise operators",
    ],
    consultancySupport: [
      "Understanding crop, term, or agri-equipment financing requirements",
      "Guidance on organizing agricultural land extracts and ownership records",
      "Assistance preparing equipment quotations or project summaries",
      "Structured application follow-up through the lender's review process",
    ],
    indicativeDocuments: [
      "Agricultural land ownership records (7/12 extract, Khatauni, or title papers)",
      "Applicant KYC and residence proof as required by the lender",
      "Bank passbook / statements and existing loan details (if any)",
      "Dealer quotation or project details for tractor, machinery, or allied setup",
    ],
    typicalUseCases: [
      "Seasonal crop cultivation & farm inputs",
      "Tractor and agricultural machinery purchase",
      "Drip irrigation, borewell & solar pump setup",
      "Dairy, poultry, warehouse & allied agri-projects",
    ],
    defaultCalculatorAmount: 600000,
    defaultCalculatorTenureYears: 5,
    defaultCalculatorRate: 9.0,
  },
  {
    slug: "government-loan",
    title: "Government Loan (4%)",
    shortTitle: "Government Loan (4%)",
    icon: "landmark",
    tagline: "Gujarat Government 4% Education Loan Scheme",
    shortDescription:
      "Guidance for eligible Gujarat students applying under the subsidized 4% Gujarat Government Education Loan scheme for India and abroad.",
    overview:
      "The Gujarat Government 4% Education Loan is a financial assistance scheme provided by the Gujarat Government to help students from economically weaker sections pursue higher education in India and abroad. Sanctioned amount and eligibility remain subject to official government norms and verification.",
    whoItHelps: [
      "Gujarat territory residents holding a valid Gujarat Government ration card",
      "Students with minimum 60% and above in HSC or diploma seeking undergraduate or higher studies",
      "Families with annual family income up to ₹6 lakh planning education in India or abroad",
    ],
    consultancySupport: [
      "Guidance on Gujarat Government 4% loan eligibility, income cap, and gap criteria",
      "Checklist support for ration card, academic records, and property collateral documents (₹22.50 lakh+ valuation)",
      "Understanding simple interest calculation and Study Period + 1 year moratorium norms",
      "Assistance tracking documentation readiness ahead of VISA and scheme verification stages",
    ],
    indicativeDocuments: [
      "Gujarat Government ration card and Gujarat domicile / resident proof",
      "HSC / Diploma mark sheets (minimum 60%+) and admission / VISA documents",
      "Official family income certificate (up to ₹6 lakh annual income)",
      "Compulsory property collateral papers (registered sale deed or 7-12 extract, valuation ₹22.50 lakh+)",
    ],
    typicalUseCases: [
      "Higher education in India, Russia, Europe & other countries",
      "Undergraduate and eligible higher study courses",
      "Education financing up to ₹15 lakh under 4% simple interest",
      "Moratorium coverage during study period plus 1 year",
    ],
    defaultCalculatorAmount: 1500000,
    defaultCalculatorTenureYears: 7,
    defaultCalculatorRate: 4.0,
  },
];

export function getServiceBySlug(slug: string): LoanService | undefined {
  return LOAN_SERVICES.find((service) => service.slug === slug);
}
