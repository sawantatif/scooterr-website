import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import RentalPlans from "@/components/RentalPlans";
import ImpactMetrics from "@/components/ImpactMetrics";
import DeliveryPartners from "@/components/DeliveryPartners";
import BrandIntro from "@/components/BrandIntro";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import CostCalculator from "@/components/CostCalculator";
import WhyScooterr from "@/components/WhyScooterr";
import EvExperience from "@/components/EvExperience";
import PartnerWithUs from "@/components/PartnerWithUs";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#075C35] selection:text-white">
      <Navbar />
      <Hero />
      <RentalPlans />
      <ImpactMetrics />
      <div id="partners">
        <DeliveryPartners />
      </div>
      <BrandIntro />
      <Solutions />
      <HowItWorks />
      <CostCalculator />
      <WhyScooterr />
      <EvExperience />
      <PartnerWithUs />
      <FinalCta />
      <Footer />
    </main>
  );
}
