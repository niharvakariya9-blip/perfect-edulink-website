import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with Perfect Edulink Pvt. Ltd. at our Surat Head Office or Ahmedabad Branch for loan consultancy and documentation assistance.",
};

export default function ContactPage() {
  return (
    <div className="pt-26 sm:pt-28 bg-transparent">
      <ContactSection standalone />
    </div>
  );
}
