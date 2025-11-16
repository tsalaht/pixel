import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import OurServicesSection from "@/components/OurServicesSection";
import OurPortfolioSection from "@/components/OurPortfolioSection";
import ContactUsSection from "@/components/ContactUsSection";
export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="page-shell">
      <OurServicesSection />
      <OurPortfolioSection />
      <ContactUsSection />

      </div>
    </>
  );
}
