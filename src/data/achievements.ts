import { withBasePath } from "@/lib/basePath";

export interface AchievementStat {
  id: string;
  label: string;
  value: string;
  note: string;
  isPlaceholder: boolean;
}

export interface CompanyAward {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  image?: string;
  isPlaceholder?: boolean;
}

/**
 * Editable Achievements & Awards configuration for Perfect Edulink Pvt. Ltd.
 * Live updates are loaded from achievements-data/achievements.json via /api/achievements.
 */
export const ACHIEVEMENT_STATS: AchievementStat[] = [
  {
    id: "students-assisted",
    label: "Student who Approved or Disbursed Loan",
    value: "1000+",
    note: "Editable count — open achievements-data/achievements.json in Notepad and change studentsAssistedCount anytime.",
    isPlaceholder: false,
  },
  {
    id: "office-locations",
    label: "Active Office Locations",
    value: "2",
    note: "Surat (Head Office) & Ahmedabad Branch, Gujarat",
    isPlaceholder: false,
  },
  {
    id: "loan-categories",
    label: "Consultancy Categories",
    value: "4",
    note: "Education, Home, Mortgage & Agriculture Loans",
    isPlaceholder: false,
  },
  {
    id: "featured-gallery",
    label: "Featured Student Posters",
    value: "19",
    note: "Live count synced from your gallery photos folder",
    isPlaceholder: false,
  },
];

export const COMPANY_AWARDS: CompanyAward[] = [
  {
    id: "award-1",
    title: "Valued Partner — Education Loan",
    issuer: "Poonawalla Fincorp",
    year: "Education Loan",
    description:
      "Awarded to Perfect Loan Solution for exemplary partnership and driving business growth in Education Loan.",
    image: withBasePath("/awards/award-01.jpg"),
    isPlaceholder: false,
  },
  {
    id: "award-2",
    title: "Certificate of Excellence",
    issuer: "Auxilo Finserve",
    year: "Education Loans",
    description:
      "Presented to Yash Dhameliya for commitment and empowering education together.",
    image: withBasePath("/awards/award-02.jpg"),
    isPlaceholder: false,
  },
  {
    id: "award-3",
    title: "Disbursement Contribution Award",
    issuer: "Axis Bank",
    year: "Appreciation",
    description:
      "In appreciation of disbursement contribution awarded to Perfect Loan Solution.",
    image: withBasePath("/awards/award-03.jpg"),
    isPlaceholder: false,
  },
  {
    id: "award-4",
    title: "Trust & Partnership Recognition",
    issuer: "Poonawalla Fincorp",
    year: "Education Loan",
    description:
      "Recognition plaque for valued journey, trust, and meaningful milestones in Education Loan.",
    image: withBasePath("/awards/award-04.jpg"),
    isPlaceholder: false,
  },
];
