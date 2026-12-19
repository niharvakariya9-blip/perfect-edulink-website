export interface BranchInfo {
  id: string;
  city: string;
  label: string;
  isHeadquarters?: boolean;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  secondaryPhoneDisplay?: string;
  secondaryPhoneHref?: string;
  whatsappDigits: string;
  hours?: string;
  mapsUrl: string;
}

/**
 * Centralized editable company configuration for Perfect Edulink Pvt. Ltd.
 * Email & CIN placeholders can be replaced with verified official details whenever ready.
 */
export const COMPANY_INFO = {
  brandName: "PERFECT EDULINK",
  legalSuffix: "PVT. LTD.",
  fullName: "PERFECT EDULINK PVT. LTD.",
  displayTitle: "Perfect Edulink Pvt. Ltd.",
  tagline: "Reach Your Dream With Loan",
  shortDescription:
    "Perfect Edulink Pvt. Ltd. is a dedicated loan consultancy headquartered in Surat with a branch in Ahmedabad, offering personalized guidance, documentation support, and application assistance.",
  disclaimer:
    "Perfect Edulink Pvt. Ltd. provides loan consultancy and application assistance. Final loan approval, interest rates, terms and disbursement are subject to the respective lender's policies, eligibility criteria and verification.",
  branches: [
    {
      id: "surat",
      city: "Surat",
      label: "Surat Head Office (HQ)",
      isHeadquarters: true,
      address:
        "817, 8th Floor, Millennium Business Hub-1, Varachha Main Rd, opp. Zoo Road, Sarthana Jakat Naka, Nana Varachha, Surat, Gujarat 395013",
      phoneDisplay: "+91 97230 74141",
      phoneHref: "tel:+919723074141",
      secondaryPhoneDisplay: "+91 63532 79848",
      secondaryPhoneHref: "tel:+916353279848",
      whatsappDigits: "919723074141",
      hours: "Mon–Sat: 9:30 AM – 8:00 PM",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Millennium+Business+Hub-1+817+Varachha+Main+Rd+Sarthana+Jakat+Naka+Surat+Gujarat+395013",
    },
    {
      id: "ahmedabad",
      city: "Ahmedabad",
      label: "Ahmedabad Branch",
      isHeadquarters: false,
      address:
        "44, 4th Floor, White House, C.G. Road / Panchwati, Ahmedabad, Gujarat 380006",
      phoneDisplay: "+91 63556 45587",
      phoneHref: "tel:+916355645587",
      whatsappDigits: "916355645587",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=White+House+CG+Road+Panchwati+Ahmedabad+Gujarat+380006",
    },
  ] as BranchInfo[],
  contact: {
    phoneDisplay: "+91 97230 74141 / +91 63532 79848 (Surat HQ)",
    phoneHref: "tel:+919723074141",
    whatsappDisplay: "+91 97230 74141",
    whatsappHref: "https://wa.me/919723074141",
    emailDisplay: "loans@perfectedulinkpvtltd.com",
    emailHref: "mailto:loans@perfectedulinkpvtltd.com",
    secondaryEmailDisplay: "perfectloansolution3@gmail.com",
    secondaryEmailHref: "mailto:perfectloansolution3@gmail.com",
    officeAddress:
      "HQ: 817, 8th Floor, Millennium Business Hub-1, Varachha Main Rd, Surat 395013 | Branch: 44, 4th Floor, White House, C.G. Road / Panchwati, Ahmedabad 380006",
    businessHours: "Mon–Sat: 9:30 AM – 8:00 PM (Surat HQ)",
    mapLabel:
      "Click below to open Surat Head Office or Ahmedabad Branch directions on Google Maps.",
  },
  aboutPlaceholders: {
    cinOrRegistrationNote:
      "[Company CIN / Registration Details — Insert Verified Corporate Information]",
    foundedYearNote: "[Year of Incorporation Placeholder]",
    serviceCoverageNote: "Surat (Head Office) & Ahmedabad Branch, Gujarat",
  },
} as const;
