"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Download,
  FileCheck2,
  FileText,
  GraduationCap,
  Home,
  Info,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { withBasePath } from "@/lib/basePath";

type DocTabKey = "student" | "coapplicant" | "admission";

interface DocumentSubSection {
  id: "salaried" | "business";
  title: string;
  subtitle: string;
  items: string[];
}

interface DocumentCategory {
  key: DocTabKey;
  label: string;
  subtitle: string;
  items: string[];
  subSections?: DocumentSubSection[];
}

const DOCUMENT_CATEGORIES: DocumentCategory[] = [
  {
    key: "student",
    label: "Student Documents",
    subtitle: "KYC, academic history & entrance scorecards",
    items: [
      "Passport-size photo & basic identity / residence KYC copy (PAN & Aadhaar per lender process)",
      "10th & 12th standard mark sheets and passing certificates",
      "All degree mark sheets / transcripts with degree certificate (if applicable)",
      "Passport copy & ownership proof copy (electricity bill / property tax bill)",
      "Entrance / language exam scorecards (PTE, IELTS, Duolingo, TOEFL, GRE, etc.)",
      "Updated student Resume / CV",
    ],
  },
  {
    key: "coapplicant",
    label: "Co-applicant Documents",
    subtitle: "Separate checklists for Salaried & Business co-applicants (Father / Mother / Sibling / Guardian)",
    items: [],
    subSections: [
      {
        id: "salaried",
        title: "For Salaried Person",
        subtitle: "Father / Mother / Brother / Sister / Uncle (Salaried)",
        items: [
          "Photo + Clear PAN Card Copy + Clear Aadhaar Card Copy",
          "Last 6 Months Salary Slip / Salary Certificate",
          "Last 2 Years Form No. 16 OR Last 2 Years ITR with Computation of Income (Acknowledgement Verify Copy)",
          "Last 6 Months Bank Statement (All Saving Bank Accounts)",
          "Cancelled / Blank Cheque Photo",
        ],
      },
      {
        id: "business",
        title: "For Business Person",
        subtitle: "Father / Mother / Brother / Sister / Uncle (Business / Self-Employed)",
        items: [
          "Photo + Clear PAN Card Copy + Clear Aadhaar Card Copy",
          "Business Proof (Udyam, Gumastadhara / VAT / GST / CST registration proof)",
          "Business Address Proof & Business Photographs",
          "Last 2 Years ITR with Computation of Income, P&L, Balance Sheet & TDS (Acknowledgement Verify Copy)",
          "Last 6 Months Bank Statement (All Saving & Current Bank Accounts) + Cheque Photo",
        ],
      },
    ],
  },
  {
    key: "admission",
    label: "Admission & Fee Documents",
    subtitle: "University offer, fee schedule & study cost breakdown",
    items: [
      "Official admission / conditional offer letter or I-20 / CAS from the university or institute",
      "Detailed tuition & semester fee structure issued by the institution",
      "Scholarship, fee-waiver, or assistantship confirmation letter (if any)",
      "Estimated living, accommodation, or travel cost sheet (if included in loan requirement)",
    ],
  },
];

type DestinationKey =
  | "india"
  | "uk"
  | "usa"
  | "canada"
  | "australia"
  | "europe"
  | "new_zealand"
  | "germany"
  | "ireland"
  | "netherlands"
  | "finland"
  | "dubai"
  | "czech_republic"
  | "france";

function CountryFlag({ country }: { country: DestinationKey }) {
  switch (country) {
    case "uk":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#012169" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0 0L60 36M60 0L0 36" stroke="#C8102E" strokeWidth="3.2" />
          <path d="M30 0V36M0 18H60" stroke="#FFFFFF" strokeWidth="10" />
          <path d="M30 0V36M0 18H60" stroke="#C8102E" strokeWidth="6" />
        </svg>
      );
    case "usa":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#FFFFFF" />
          <rect y="0" width="60" height="4" fill="#B22234" />
          <rect y="8" width="60" height="4" fill="#B22234" />
          <rect y="16" width="60" height="4" fill="#B22234" />
          <rect y="24" width="60" height="4" fill="#B22234" />
          <rect y="32" width="60" height="4" fill="#B22234" />
          <rect width="26" height="20" fill="#3C3B6E" />
          <circle cx="5" cy="4.5" r="1.1" fill="#FFFFFF" />
          <circle cx="11" cy="4.5" r="1.1" fill="#FFFFFF" />
          <circle cx="17" cy="4.5" r="1.1" fill="#FFFFFF" />
          <circle cx="22" cy="4.5" r="1.1" fill="#FFFFFF" />
          <circle cx="8" cy="9.5" r="1.1" fill="#FFFFFF" />
          <circle cx="14" cy="9.5" r="1.1" fill="#FFFFFF" />
          <circle cx="20" cy="9.5" r="1.1" fill="#FFFFFF" />
          <circle cx="5" cy="14.5" r="1.1" fill="#FFFFFF" />
          <circle cx="11" cy="14.5" r="1.1" fill="#FFFFFF" />
          <circle cx="17" cy="14.5" r="1.1" fill="#FFFFFF" />
          <circle cx="22" cy="14.5" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case "canada":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#FFFFFF" />
          <rect width="14" height="36" fill="#D80621" />
          <rect x="46" width="14" height="36" fill="#D80621" />
          <path
            d="M30 6L32.2 12.2L36.5 11.2L34.5 15.8L38.8 16.5L36.2 19.6L37.4 22.8L31.4 21.8L31.4 29H28.6L28.6 21.8L22.6 22.8L23.8 19.6L21.2 16.5L25.5 15.8L23.5 11.2L27.8 12.2Z"
            fill="#D80621"
          />
        </svg>
      );
    case "australia":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#00008B" />
          <rect width="26" height="18" fill="#012169" />
          <path d="M0 0L26 18M26 0L0 18" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0 0L26 18M26 0L0 18" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M13 0V18M0 9H26" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M13 0V18M0 9H26" stroke="#C8102E" strokeWidth="3" />
          <circle cx="13" cy="27" r="2.6" fill="#FFFFFF" />
          <circle cx="44" cy="9" r="1.6" fill="#FFFFFF" />
          <circle cx="38" cy="17" r="1.6" fill="#FFFFFF" />
          <circle cx="50" cy="16" r="1.6" fill="#FFFFFF" />
          <circle cx="44" cy="25" r="1.8" fill="#FFFFFF" />
          <circle cx="48" cy="21" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case "europe":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#003399" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 30 + Math.cos(rad) * 11;
            const cy = 18 + Math.sin(rad) * 11;
            return <circle key={deg} cx={cx} cy={cy} r="1.35" fill="#FFCC00" />;
          })}
        </svg>
      );
    case "india":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="12" fill="#FF9933" />
          <rect y="12" width="60" height="12" fill="#FFFFFF" />
          <rect y="24" width="60" height="12" fill="#138808" />
          <circle cx="30" cy="18" r="4.5" fill="none" stroke="#000080" strokeWidth="1.2" />
          <circle cx="30" cy="18" r="1.1" fill="#000080" />
        </svg>
      );
    case "new_zealand":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#012169" />
          <rect width="26" height="18" fill="#012169" />
          <path d="M0 0L26 18M26 0L0 18" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0 0L26 18M26 0L0 18" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M13 0V18M0 9H26" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M13 0V18M0 9H26" stroke="#C8102E" strokeWidth="3" />
          <circle cx="44" cy="8" r="2.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx="37" cy="16" r="2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx="51" cy="15" r="2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.9" />
          <circle cx="44" cy="27" r="2.4" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.9" />
        </svg>
      );
    case "germany":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="12" fill="#111827" />
          <rect y="12" width="60" height="12" fill="#DD0000" />
          <rect y="24" width="60" height="12" fill="#FFCE00" />
        </svg>
      );
    case "ireland":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="20" height="36" fill="#169B62" />
          <rect x="20" width="20" height="36" fill="#FFFFFF" />
          <rect x="40" width="20" height="36" fill="#FF883E" />
        </svg>
      );
    case "netherlands":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="12" fill="#AE1C28" />
          <rect y="12" width="60" height="12" fill="#FFFFFF" />
          <rect y="24" width="60" height="12" fill="#21468B" />
        </svg>
      );
    case "finland":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="36" fill="#FFFFFF" />
          <rect x="17" width="9" height="36" fill="#003580" />
          <rect y="13.5" width="60" height="9" fill="#003580" />
        </svg>
      );
    case "dubai":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect x="15" width="45" height="12" fill="#00732F" />
          <rect x="15" y="12" width="45" height="12" fill="#FFFFFF" />
          <rect x="15" y="24" width="45" height="12" fill="#111827" />
          <rect width="15" height="36" fill="#FF0000" />
        </svg>
      );
    case "czech_republic":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="60" height="18" fill="#FFFFFF" />
          <rect y="18" width="60" height="18" fill="#D7141A" />
          <polygon points="0,0 30,18 0,36" fill="#11457E" />
        </svg>
      );
    case "france":
      return (
        <svg viewBox="0 0 60 36" className="w-full h-full" aria-hidden="true">
          <rect width="20" height="36" fill="#0055A4" />
          <rect x="20" width="20" height="36" fill="#FFFFFF" />
          <rect x="40" width="20" height="36" fill="#EF4135" />
        </svg>
      );
  }
}

function DestinationLandmark({ country }: { country: DestinationKey }) {
  switch (country) {
    case "uk":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyUk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BFD9F2" />
              <stop offset="100%" stopColor="#E9F2FA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyUk)" />
          <ellipse cx="52" cy="36" rx="28" ry="10" fill="#FFFFFF" fillOpacity="0.65" />
          <ellipse cx="168" cy="48" rx="34" ry="11" fill="#FFFFFF" fillOpacity="0.55" />
          {/* Palace of Westminster & Big Ben */}
          <rect x="18" y="102" width="128" height="48" fill="#C9A86B" />
          <rect x="24" y="92" width="26" height="58" fill="#B69356" />
          <polygon points="24,92 37,70 50,92" fill="#3B4D68" />
          <rect x="60" y="96" width="62" height="54" fill="#D5B880" />
          <polygon points="75,96 86,78 97,96" fill="#475C7A" />
          {/* Big Ben Clock Tower */}
          <rect x="148" y="52" width="32" height="98" fill="#C8A66A" />
          <rect x="146" y="48" width="36" height="18" fill="#B59155" />
          <circle cx="164" cy="57" r="6.5" fill="#FFFDF7" stroke="#10233F" strokeWidth="1.4" />
          <polygon points="148,48 164,14 180,48" fill="#2A3E59" />
          <rect x="0" y="148" width="220" height="22" fill="#29527A" fillOpacity="0.7" />
        </svg>
      );
    case "usa":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyUsa" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9CFF0" />
              <stop offset="100%" stopColor="#E6F0FA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyUsa)" />
          {/* NY Skyline silhouette */}
          <rect x="12" y="92" width="22" height="58" fill="#7D98B6" />
          <rect x="38" y="74" width="24" height="76" fill="#6380A3" />
          <rect x="148" y="82" width="26" height="68" fill="#7490B0" />
          <rect x="178" y="96" width="26" height="54" fill="#8AA4C0" />
          {/* Statue of Liberty Pedestal & Silhouette */}
          <rect x="92" y="114" width="36" height="36" fill="#B9AD98" />
          <rect x="86" y="140" width="48" height="12" fill="#9E927D" />
          <path d="M100 114L104 68H116L120 114Z" fill="#5D9E8E" />
          <circle cx="110" cy="60" r="6.5" fill="#5D9E8E" />
          <path d="M102 55L110 47L118 55" stroke="#5D9E8E" strokeWidth="2" fill="none" />
          <path d="M102 74L84 40" stroke="#5D9E8E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="83" cy="36" r="3.5" fill="#D6AD60" />
          <rect x="0" y="148" width="220" height="22" fill="#325D88" fillOpacity="0.68" />
        </svg>
      );
    case "canada":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyCa" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D5F0" />
              <stop offset="100%" stopColor="#EAF2FA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyCa)" />
          <ellipse cx="164" cy="40" rx="30" ry="10" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Toronto Skyline */}
          <rect x="18" y="96" width="24" height="54" fill="#6D86A5" />
          <rect x="46" y="80" width="22" height="70" fill="#516B8C" />
          <rect x="132" y="88" width="24" height="62" fill="#5C7798" />
          <rect x="160" y="76" width="24" height="74" fill="#466080" />
          <rect x="188" y="98" width="18" height="52" fill="#6D86A5" />
          {/* CN Tower */}
          <path d="M105 148L108 54H112L115 148Z" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <ellipse cx="110" cy="56" rx="16" ry="5" fill="#334155" />
          <ellipse cx="110" cy="53" rx="12" ry="3.5" fill="#94A3B8" />
          <line x1="110" y1="49" x2="110" y2="16" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="78" cy="144" rx="22" ry="8" fill="#E2E8F0" />
          <rect x="0" y="148" width="220" height="22" fill="#2A537C" fillOpacity="0.72" />
        </svg>
      );
    case "australia":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyAu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A6CEF0" />
              <stop offset="100%" stopColor="#E4F0FB" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyAu)" />
          <ellipse cx="48" cy="40" rx="26" ry="9" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Sydney Opera House Sails */}
          <path d="M24 134 C34 86, 56 70, 68 134 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M58 134 C72 68, 102 52, 114 134 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M98 134 C112 78, 138 68, 152 134 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
          <path d="M142 134 C156 94, 176 88, 192 134 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="16" y="132" width="188" height="16" rx="3" fill="#B8A994" />
          {/* Sydney Harbour Water */}
          <rect x="0" y="146" width="220" height="24" fill="#1E5F92" fillOpacity="0.82" />
          <line x1="25" y1="154" x2="95" y2="154" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="125" y1="158" x2="195" y2="158" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.5" />
        </svg>
      );
    case "europe":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyEu" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D5F2" />
              <stop offset="100%" stopColor="#EEF3FA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyEu)" />
          <ellipse cx="165" cy="42" rx="30" ry="10" fill="#FFFFFF" fillOpacity="0.65" />
          {/* Classical European Arena / Colosseum Arches */}
          <path d="M26 144 V82 Q110 70 194 82 V144 Z" fill="#D9C5A3" stroke="#9E8866" strokeWidth="1" />
          {[38, 66, 94, 122, 150, 174].map((x) => (
            <path key={`top-${x}`} d={`M${x} 106 V92 Q${x + 7} 86 ${x + 14} 92 V106 Z`} fill="#7A6B57" />
          ))}
          {[38, 66, 94, 122, 150, 174].map((x) => (
            <path key={`bot-${x}`} d={`M${x} 138 V120 Q${x + 7} 114 ${x + 14} 120 V138 Z`} fill="#5C4F3E" />
          ))}
          <rect x="0" y="144" width="220" height="26" fill="#476B53" fillOpacity="0.78" />
        </svg>
      );
    case "india":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyIn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C4DCF2" />
              <stop offset="100%" stopColor="#F5ECE2" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyIn)" />
          {/* Side Minarets */}
          <rect x="28" y="84" width="8" height="58" fill="#F8F5EE" stroke="#CBD5E1" strokeWidth="0.8" />
          <path d="M27 84 Q32 74 37 84 Z" fill="#E8DFCE" />
          <rect x="184" y="84" width="8" height="58" fill="#F8F5EE" stroke="#CBD5E1" strokeWidth="0.8" />
          <path d="M183 84 Q188 74 193 84 Z" fill="#E8DFCE" />
          <rect x="48" y="92" width="7" height="50" fill="#F3EFE6" stroke="#CBD5E1" strokeWidth="0.8" />
          <rect x="165" y="92" width="7" height="50" fill="#F3EFE6" stroke="#CBD5E1" strokeWidth="0.8" />
          {/* Taj Mahal Main Structure & Onion Dome */}
          <rect x="64" y="96" width="92" height="46" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M96 142 V114 Q110 100 124 114 V142 Z" fill="#475569" fillOpacity="0.6" />
          <path d="M84 96 C82 70, 96 54, 110 48 C124 54, 138 70, 136 96 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="110" y1="38" x2="110" y2="48" stroke="#D6AD60" strokeWidth="2" />
          {/* Reflecting Pool */}
          <rect x="0" y="142" width="220" height="28" fill="#5D8EB8" fillOpacity="0.72" />
          <polygon points="88,142 132,142 146,170 74,170" fill="#93C5FD" fillOpacity="0.55" />
        </svg>
      );
    case "new_zealand":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyNz" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9ED0F5" />
              <stop offset="100%" stopColor="#E6F4FA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyNz)" />
          {/* Distant Alps */}
          <polygon points="0,142 42,88 86,142" fill="#6E8CA8" />
          <polygon points="30,104 42,88 54,104" fill="#FFFFFF" />
          <polygon points="128,142 174,82 220,142" fill="#5E7B96" />
          <polygon points="161,99 174,82 187,99" fill="#FFFFFF" />
          {/* Auckland Sky Tower */}
          <rect x="106" y="48" width="8" height="96" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <ellipse cx="110" cy="54" rx="18" ry="5.5" fill="#1E3A5F" />
          <ellipse cx="110" cy="49" rx="12" ry="3.5" fill="#D6AD60" />
          <line x1="110" y1="45" x2="110" y2="16" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="0" y="142" width="220" height="28" fill="#1D628B" fillOpacity="0.8" />
        </svg>
      );
    case "germany":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyDe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D5F2" />
              <stop offset="100%" stopColor="#F4EFE6" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyDe)" />
          {/* Brandenburg Gate */}
          <rect x="34" y="64" width="152" height="16" fill="#D7C4A3" stroke="#9A8462" strokeWidth="1" />
          <rect x="86" y="48" width="48" height="16" fill="#CBB38E" />
          <circle cx="110" cy="40" r="7" fill="#D6AD60" />
          {[44, 70, 96, 120, 146, 170].map((x) => (
            <rect key={x} x={x} y="80" width="9" height="62" fill="#E3D3B8" stroke="#9A8462" strokeWidth="0.9" />
          ))}
          <rect x="26" y="140" width="168" height="10" fill="#B5A181" />
          <rect x="0" y="148" width="220" height="22" fill="#475569" fillOpacity="0.72" />
        </svg>
      );
    case "ireland":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyIe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B2DCF2" />
              <stop offset="100%" stopColor="#E6F5EC" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyIe)" />
          {/* Georgian Riverside Buildings */}
          <rect x="18" y="88" width="36" height="50" fill="#C77D58" />
          <rect x="56" y="80" width="34" height="58" fill="#4E7A65" />
          <rect x="132" y="84" width="34" height="54" fill="#D9A86C" />
          <rect x="168" y="92" width="34" height="46" fill="#5B869E" />
          {/* Ha'penny Bridge Arch */}
          <path d="M36 138 Q110 92 184 138" stroke="#FFFFFF" strokeWidth="6" fill="none" />
          <path d="M36 138 Q110 92 184 138" stroke="#1E3A5F" strokeWidth="2.5" fill="none" />
          <rect x="0" y="138" width="220" height="32" fill="#2A6F8E" fillOpacity="0.82" />
        </svg>
      );
    case "netherlands":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyNl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ADD6F4" />
              <stop offset="100%" stopColor="#EDF5FC" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyNl)" />
          {/* Canal Houses */}
          <rect x="22" y="82" width="32" height="58" fill="#B84A39" />
          <polygon points="22,82 38,62 54,82" fill="#8C3123" />
          <rect x="56" y="76" width="32" height="64" fill="#2E4A6F" />
          <polygon points="56,76 72,58 88,76" fill="#1D3350" />
          {/* Dutch Windmill */}
          <polygon points="146,140 156,76 172,76 182,140" fill="#7D5A44" />
          <polygon points="154,76 164,62 174,76" fill="#4A3427" />
          <line x1="134" y1="54" x2="194" y2="114" stroke="#F8FAFC" strokeWidth="3.5" />
          <line x1="194" y1="54" x2="134" y2="114" stroke="#F8FAFC" strokeWidth="3.5" />
          <circle cx="164" cy="84" r="4" fill="#D6AD60" />
          <rect x="0" y="140" width="220" height="30" fill="#2A6592" fillOpacity="0.82" />
        </svg>
      );
    case "finland":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyFi" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94C5EC" />
              <stop offset="100%" stopColor="#EAF4FC" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyFi)" />
          {/* Helsinki Cathedral */}
          <rect x="52" y="96" width="116" height="40" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <rect x="94" y="64" width="32" height="34" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M90 64 Q110 34 130 64 Z" fill="#3B8C75" />
          <path d="M58 96 Q68 78 78 96 Z" fill="#3B8C75" />
          <path d="M142 96 Q152 78 162 96 Z" fill="#3B8C75" />
          <polygon points="36,144 54,136 166,136 184,144" fill="#CBD5E1" />
          <rect x="0" y="144" width="220" height="26" fill="#2C699A" fillOpacity="0.78" />
        </svg>
      );
    case "dubai":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyAe" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCE0B2" />
              <stop offset="100%" stopColor="#D6ECFA" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyAe)" />
          <circle cx="170" cy="42" r="14" fill="#D6AD60" fillOpacity="0.55" />
          {/* Dubai Skyline + Burj Khalifa */}
          <rect x="26" y="102" width="22" height="44" fill="#5D7FA3" />
          <rect x="54" y="88" width="22" height="58" fill="#46688D" />
          <rect x="142" y="94" width="22" height="52" fill="#4C7096" />
          <rect x="170" y="108" width="22" height="38" fill="#6789AD" />
          <polygon points="107,12 113,12 126,146 94,146" fill="#E2E8F0" stroke="#475569" strokeWidth="1" />
          <line x1="110" y1="6" x2="110" y2="18" stroke="#1E293B" strokeWidth="2" />
          <rect x="0" y="144" width="220" height="26" fill="#1D689B" fillOpacity="0.82" />
        </svg>
      );
    case "czech_republic":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyCz" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D5F2" />
              <stop offset="100%" stopColor="#F5ECE3" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyCz)" />
          {/* Prague Spires & Castle */}
          <rect x="44" y="88" width="132" height="42" fill="#E6D5B8" />
          <polygon points="56,88 64,54 72,88" fill="#4B6A62" />
          <polygon points="98,88 110,36 122,88" fill="#3D5A52" />
          <polygon points="148,88 156,56 164,88" fill="#4B6A62" />
          {/* Charles Bridge */}
          <rect x="12" y="124" width="196" height="14" fill="#B59B78" />
          <path d="M26 148 Q50 128 74 148 M86 148 Q110 128 134 148 M146 148 Q170 128 194 148" fill="#326C96" />
          <rect x="0" y="144" width="220" height="26" fill="#2A628F" fillOpacity="0.82" />
        </svg>
      );
    case "france":
      return (
        <svg viewBox="0 0 220 170" className="w-full h-full object-cover" aria-hidden="true">
          <defs>
            <linearGradient id="skyFr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8D5F2" />
              <stop offset="100%" stopColor="#F5EFEB" />
            </linearGradient>
          </defs>
          <rect width="220" height="170" fill="url(#skyFr)" />
          <ellipse cx="48" cy="40" rx="26" ry="9" fill="#FFFFFF" fillOpacity="0.6" />
          <ellipse cx="38" cy="138" rx="34" ry="18" fill="#5D8768" />
          <ellipse cx="182" cy="138" rx="34" ry="18" fill="#5D8768" />
          {/* Eiffel Tower */}
          <path
            d="M110 20 L114 58 L128 112 L152 148 H132 Q110 124 88 148 H68 L92 112 L106 58 Z"
            fill="#6C584C"
          />
          <rect x="92" y="106" width="36" height="6" fill="#4A3B32" />
          <rect x="100" y="64" width="20" height="5" fill="#4A3B32" />
          <line x1="110" y1="12" x2="110" y2="24" stroke="#4A3B32" strokeWidth="2.5" />
          <rect x="0" y="146" width="220" height="24" fill="#476B53" fillOpacity="0.82" />
        </svg>
      );
  }
}

function BooksCapGlobeIllustration() {
  return (
    <div className="relative flex items-center justify-center p-4">
      <svg
        viewBox="0 0 280 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Graduation cap, books, and globe representing education loan documentation"
        className="w-full max-w-[260px] h-auto drop-shadow-md"
      >
        {/* Subtle ground shadow */}
        <ellipse cx="140" cy="186" rx="108" ry="12" fill="#10233F" fillOpacity="0.1" />

        {/* Globe on Right */}
        <circle cx="198" cy="126" r="44" fill="#3B82C4" stroke="#10233F" strokeWidth="2" />
        <path
          d="M174 104 C182 98, 198 102, 196 116 C194 128, 212 130, 218 142 C206 154, 184 152, 174 136 Z"
          fill="#74B97B"
        />
        <path
          d="M210 92 C222 96, 232 108, 228 122 C218 120, 208 110, 210 92 Z"
          fill="#74B97B"
        />
        <path d="M168 164 A48 48 0 0 0 232 94" stroke="#10233F" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        <line x1="198" y1="173" x2="198" y2="184" stroke="#10233F" strokeWidth="4" />
        <rect x="176" y="182" width="44" height="6" rx="3" fill="#10233F" />

        {/* Stack of Books on Left */}
        <rect x="34" y="156" width="128" height="24" rx="5" fill="#1D6FA5" stroke="#10233F" strokeWidth="1.8" />
        <rect x="42" y="162" width="112" height="12" rx="2" fill="#F8FAFC" />

        <rect x="42" y="130" width="116" height="24" rx="5" fill="#E6EEF8" stroke="#10233F" strokeWidth="1.8" />
        <line x1="56" y1="142" x2="144" y2="142" stroke="#94A3B8" strokeWidth="2" />

        <rect x="38" y="104" width="122" height="24" rx="5" fill="#E89A3C" stroke="#10233F" strokeWidth="1.8" />
        <rect x="46" y="110" width="106" height="12" rx="2" fill="#FFFBF2" />

        {/* Graduation Cap on Top of Books */}
        <rect x="66" y="84" width="66" height="20" rx="4" fill="#10233F" />
        <polygon points="36,78 99,56 162,78 99,98" fill="#1E293B" stroke="#09172B" strokeWidth="1.8" />
        <circle cx="99" cy="77" r="3.5" fill="#D6AD60" />
        <path d="M99 77 L62 88 V114" stroke="#D6AD60" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <circle cx="62" cy="116" r="3.5" fill="#D6AD60" />
      </svg>
    </div>
  );
}

const COVER_ITEMS = [
  { title: "Tuition Fees", icon: GraduationCap },
  { title: "Living Expenses", icon: Home },
  { title: "Accommodation", icon: Building2 },
  { title: "Travel & Other Eligible Costs", icon: Plane },
];

const DESTINATIONS: Array<{
  name: string;
  key: DestinationKey;
}> = [
  { name: "India", key: "india" },
  { name: "UK", key: "uk" },
  { name: "USA", key: "usa" },
  { name: "Canada", key: "canada" },
  { name: "Australia", key: "australia" },
  { name: "Europe", key: "europe" },
  { name: "New Zealand", key: "new_zealand" },
  { name: "Germany", key: "germany" },
  { name: "Ireland", key: "ireland" },
  { name: "Netherlands", key: "netherlands" },
  { name: "Finland", key: "finland" },
  { name: "Dubai", key: "dubai" },
  { name: "Czech Republic", key: "czech_republic" },
  { name: "France", key: "france" },
];

export function EducationLoanSections() {
  const [activeDocKey, setActiveDocKey] = useState<DocTabKey | null>("coapplicant");
  const [coApplicantPart, setCoApplicantPart] = useState<
    "all" | "salaried" | "business"
  >("all");

  const activeCategory =
    DOCUMENT_CATEGORIES.find((cat) => cat.key === activeDocKey) ?? null;

  return (
    <>
      {/* 1. Secured vs Unsecured Loan Section (Right after Loan Consultancy Service Hero) */}
      <section
        aria-labelledby="loan-security-types-heading"
        className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7424] mb-2">
              Loan Structure Options
            </span>
            <h2
              id="loan-security-types-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary tracking-tight"
            >
              Secured &amp; Unsecured Education Loan Guidance
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink-muted">
              We assist students and families across both collateral-backed and
              non-collateral education loan pathways depending on profile and
              lender eligibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Secured Loan Card */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-white/85 bg-white/70 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_38px_rgba(16,35,63,0.07)] hover:border-gold/70 hover:bg-white/85 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center shadow-sm">
                      <ShieldCheck
                        className="w-6 h-6 text-gold-light"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7424]">
                        Collateral-Backed
                      </span>
                      <h3 className="font-heading text-xl font-bold text-navy-primary">
                        Secured Loan
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  Education loan options supported by eligible tangible
                  security (such as residential/commercial property or approved
                  fixed deposits) as per lender norms.
                </p>

                <ul className="space-y-2.5 text-sm text-navy-primary">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Suitable when planning higher tuition and living outlays
                      for domestic or international universities
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Guidance on organizing property title chain, tax receipts,
                      and valuation readiness documents
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Structured coordination through lender legal and technical
                      property review stages
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70">
                <a
                  href="#apply-now"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-primary hover:text-[#9E7424] transition-colors"
                >
                  <span>Enquire for Secured Loan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>

            {/* Unsecured Loan Card */}
            <motion.article
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="rounded-3xl border border-white/85 bg-white/70 backdrop-blur-xl p-6 sm:p-8 shadow-[0_14px_38px_rgba(16,35,63,0.07)] hover:border-gold/70 hover:bg-white/85 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-navy-primary flex items-center justify-center shadow-sm">
                      <Sparkles
                        className="w-6 h-6 text-gold-light"
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7424]">
                        Non-Collateral
                      </span>
                      <h3 className="font-heading text-xl font-bold text-navy-primary">
                        Unsecured Loan
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  Non-collateral education loan pathways evaluated on university
                  recognition, student academic credentials, and co-applicant
                  financial stability.
                </p>

                <ul className="space-y-2.5 text-sm text-navy-primary">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      No residential or commercial property mortgage required for
                      eligible profiles
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Clear checklists for admission offers, academic records,
                      and co-applicant income documents
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>
                      Application assistance aligned with university deposit and
                      visa timelines
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/70">
                <a
                  href="#apply-now"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-primary hover:text-[#9E7424] transition-colors"
                >
                  <span>Enquire for Unsecured Loan</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 2. What Can Your Education Loan Cover? */}
      <section
        aria-labelledby="loan-cover-heading"
        className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10">
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
            <h2
              id="loan-cover-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary text-center tracking-tight"
            >
              What Can Your Education Loan Cover?
            </h2>
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COVER_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 px-6 py-7 text-center shadow-[0_12px_30px_rgba(16,35,63,0.06)] hover:border-gold/70 hover:bg-white/90 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center gap-3.5"
                >
                  <div className="w-13 h-13 rounded-2xl bg-navy-primary/[0.06] border border-navy-primary/10 flex items-center justify-center">
                    <Icon
                      className="w-7 h-7 text-navy-primary stroke-[1.9]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy-primary leading-snug">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Study in India or Abroad (with Country Flags) */}
      <section
        aria-labelledby="study-destinations-heading"
        className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10">
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
            <h2
              id="study-destinations-heading"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary text-center tracking-tight"
            >
              Study in India or Abroad
            </h2>
            <span
              className="hidden sm:block h-[2px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent via-gold/75 to-gold"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 sm:gap-3">
            {DESTINATIONS.map((dest, idx) => (
              <motion.div
                key={dest.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className="group relative rounded-xl overflow-hidden border border-white/90 bg-white/75 backdrop-blur-xl shadow-[0_8px_22px_rgba(16,35,63,0.08)] hover:border-gold hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
              >
                {/* Compact Landmark Illustration + Top-Right Flag Badge */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <DestinationLandmark country={dest.key} />
                  <div
                    className="absolute top-1.5 right-1.5 w-6 h-3.5 rounded-[4px] overflow-hidden border border-white shadow-sm"
                    title={`${dest.name} Flag`}
                  >
                    <CountryFlag country={dest.key} />
                  </div>
                </div>

                {/* Compact Bottom Navy Caption Strip with Flag & Country Name */}
                <div className="bg-navy-primary text-white py-1.5 px-2 flex items-center justify-center gap-1.5 border-t border-gold/30">
                  <span className="w-4 h-2.5 rounded-[2px] overflow-hidden border border-white/40 shrink-0">
                    <CountryFlag country={dest.key} />
                  </span>
                  <span className="font-heading text-[11px] sm:text-xs font-bold tracking-wide truncate">
                    {dest.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Documents You May Need (Interactive Buttons) */}
      <section
        aria-labelledby="documents-needed-heading"
        className="py-12 sm:py-16 bg-transparent border-t border-navy-primary/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white/70 backdrop-blur-xl border border-white/90 p-6 sm:p-8 lg:p-10 shadow-[0_18px_48px_rgba(16,35,63,0.08)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Graduation Cap, Books & Globe Illustration */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center">
                <BooksCapGlobeIllustration />
              </div>

              {/* Right: Heading + 3 Interactive Document Buttons */}
              <div className="lg:col-span-8 lg:border-l lg:border-gold/50 lg:pl-8 space-y-5">
                <div>
                  <h2
                    id="documents-needed-heading"
                    className="font-heading text-2xl sm:text-3xl font-extrabold text-navy-primary tracking-tight"
                  >
                    Documents You May Need
                  </h2>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Click any category button below to view the indicative
                    document requirements.
                  </p>
                </div>

                {/* 3 Interactive Document Category Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {DOCUMENT_CATEGORIES.map((cat) => {
                    const isActive = activeDocKey === cat.key;
                    const Icon =
                      cat.key === "student"
                        ? GraduationCap
                        : cat.key === "coapplicant"
                        ? Users
                        : FileText;

                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() =>
                          setActiveDocKey(isActive ? null : cat.key)
                        }
                        aria-expanded={isActive}
                        className={`group rounded-2xl border px-4 py-4 text-left flex items-center justify-between gap-3 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                          isActive
                            ? "bg-navy-primary text-white border-gold shadow-[0_10px_26px_rgba(16,35,63,0.18)]"
                            : "bg-white/80 text-navy-primary border-slate-200/90 hover:border-gold hover:bg-white shadow-sm"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              isActive
                                ? "bg-gold/20 border border-gold/40"
                                : "bg-navy-primary/[0.06] border border-navy-primary/10 group-hover:bg-navy-primary group-hover:text-gold-light"
                            }`}
                          >
                            <Icon
                              className={`w-5 h-5 ${
                                isActive
                                  ? "text-gold-light"
                                  : "text-navy-primary group-hover:text-gold-light"
                              }`}
                              aria-hidden="true"
                            />
                          </div>
                          <span className="font-heading text-sm font-bold leading-snug">
                            {cat.label}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isActive
                              ? "rotate-180 text-gold-light"
                              : "text-ink-muted"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Expandable Checklist Drawer for Active Document Button */}
                <AnimatePresence initial={false} mode="wait">
                  {activeCategory && (
                    <motion.div
                      key={activeCategory.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-2xl border border-gold/45 bg-white/85 backdrop-blur-md p-5 space-y-3 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                        <div>
                          <h3 className="font-heading text-base font-bold text-navy-primary">
                            {activeCategory.label}
                          </h3>
                          <p className="text-xs text-ink-muted">
                            {activeCategory.subtitle}
                          </p>
                        </div>
                        {activeCategory.subSections ? (
                          <div
                            className="inline-flex rounded-xl border border-slate-200 bg-surface-bg p-0.5 gap-1"
                            role="group"
                            aria-label="Filter Co-applicant document type"
                          >
                            {(
                              [
                                { id: "all", label: "Salaried & Business" },
                                { id: "salaried", label: "Salaried" },
                                { id: "business", label: "Business" },
                              ] as const
                            ).map((tab) => (
                              <button
                                key={tab.id}
                                type="button"
                                onClick={() => setCoApplicantPart(tab.id)}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                                  coApplicantPart === tab.id
                                    ? "bg-navy-primary text-gold-light"
                                    : "text-ink-muted hover:text-navy-primary"
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <span className="rounded-full bg-gold/15 border border-gold/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#9E7424]">
                            Interactive Checklist
                          </span>
                        )}
                      </div>

                      {activeCategory.subSections ? (
                        <div
                          className={`grid gap-4 ${
                            coApplicantPart === "all"
                              ? "grid-cols-1 md:grid-cols-2"
                              : "grid-cols-1"
                          }`}
                        >
                          {activeCategory.subSections
                            .filter(
                              (sub) =>
                                coApplicantPart === "all" ||
                                sub.id === coApplicantPart
                            )
                            .map((sub) => (
                              <div
                                key={sub.id}
                                className="rounded-xl border border-slate-200/90 bg-surface-bg/65 p-4 space-y-2.5"
                              >
                                <div className="pb-2 border-b border-slate-200/80">
                                  <h4 className="font-heading text-sm font-bold text-navy-primary">
                                    {sub.title}
                                  </h4>
                                  <p className="text-[11px] text-ink-muted">
                                    {sub.subtitle}
                                  </p>
                                </div>
                                <ul className="space-y-2 text-xs sm:text-sm text-navy-primary">
                                  {sub.items.map((doc) => (
                                    <li
                                      key={doc}
                                      className="flex items-start gap-2"
                                    >
                                      <FileCheck2
                                        className="w-4 h-4 text-[#9E7424] shrink-0 mt-0.5"
                                        aria-hidden="true"
                                      />
                                      <span>{doc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <ul className="space-y-2 text-sm text-navy-primary">
                          {activeCategory.items.map((doc) => (
                            <li key={doc} className="flex items-start gap-2.5">
                              <FileCheck2
                                className="w-4 h-4 text-[#9E7424] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="flex items-center gap-2 text-xs sm:text-sm text-ink-muted">
                    <Info
                      className="w-4 h-4 text-navy-primary shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Final checklist depends on lender and applicant profile.
                    </span>
                  </p>

                  <a
                    href={withBasePath(
                      "/documents/unsecured-education-loan-document-list.pdf"
                    )}
                    download="Unsecured-Education-Loan-Document-List.pdf"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-primary hover:bg-navy-dark border border-gold/45 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_10px_24px_rgba(16,35,63,0.16)] transition-all duration-200 hover:-translate-y-0.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <Download
                      className="w-4 h-4 text-gold-light"
                      aria-hidden="true"
                    />
                    <span>Download Required Document List</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
