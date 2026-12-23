export type LoanIconKey =
  | "home"
  | "graduation"
  | "building"
  | "sprout";

export interface LoanService {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LoanIconKey;
  tagline: string;
  shortDescription: string;
  overview: string;
  whoItHelps: string[];
  consultancySupport: string[];
  indicativeDocuments: string[];
  typicalUseCases: string[];
  defaultCalculatorAmount: number;
  defaultCalculatorTenureYears: number;
  defaultCalculatorRate: number;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "compass"
    | "fileCheck"
    | "grid"
    | "messageSquare"
    | "heartHandshake"
    | "clipboardCheck";
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  detail: string;
  iconName: "userCheck" | "landmark" | "fileCheck" | "handshake";
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleOrCity: string;
  loanCategory: string;
  quote: string;
  isDemoPlaceholder: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryFormData {
  fullName: string;
  mobileNumber: string;
  email: string;
  city: string;
  state: string;
  guardianName: string;
  guardianRelation: string;
  guardianMobile: string;
  guardianOccupation: string;
  guardianMonthlyIncome: string;
  loanType: string;
  requiredAmount: string;
  employmentType: string;
  monthlyIncome: string;
  preferredContactMethod: string;
  message: string;
  consent: boolean;
}
