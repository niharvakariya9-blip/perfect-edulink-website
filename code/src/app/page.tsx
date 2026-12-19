import { HeroSection } from "@/components/sections/HeroSection";
import { LoanServicesSection } from "@/components/sections/LoanServicesSection";
import { StudentGallerySection } from "@/components/sections/StudentGallerySection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { EmiCalculatorSection } from "@/components/sections/EmiCalculatorSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { EnquiryFormSection } from "@/components/sections/EnquiryFormSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LoanServicesSection />
      <StudentGallerySection />
      <WhyChooseSection />
      <AchievementsSection />
      <HowItWorksSection />
      <EmiCalculatorSection />
      <AboutPreviewSection />
      <EnquiryFormSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
