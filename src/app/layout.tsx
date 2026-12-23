import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { PageBackdrop } from "@/components/PageBackdrop";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { withBasePath } from "@/lib/basePath";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: withBasePath("/logo.jpg"), type: "image/jpeg" },
      { url: withBasePath("/favicon.ico"), type: "image/x-icon" },
    ],
    shortcut: withBasePath("/logo.jpg"),
    apple: withBasePath("/logo.jpg"),
  },
  title: {
    default: "Perfect Edulink Pvt. Ltd. | Premium Loan Consultancy & Application Assistance",
    template: "%s | Perfect Edulink Pvt. Ltd.",
  },
  description:
    "Perfect Edulink Pvt. Ltd. provides personalized loan consultancy, documentation guidance, and application assistance across education, home, mortgage, and agriculture loan categories.",
  keywords: [
    "Perfect Edulink Pvt. Ltd.",
    "Loan Consultancy India",
    "Education Loan Assistance",
    "Home Loan Assistance",
    "Mortgage Loan Consultancy",
    "Agriculture Loan Guidance",
    "EMI Calculator INR",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Perfect Edulink Pvt. Ltd.",
    title: "Perfect Edulink Pvt. Ltd. | Reach Your Dream With Loan",
    description:
      "Simplify your loan journey with personalized consultancy, documentation checklists, EMI planning, and dedicated application assistance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#eef2f8] text-ink">
        <MotionProvider>
          <PageBackdrop />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
