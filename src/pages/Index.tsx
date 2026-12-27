import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EvidenceBand from "@/components/EvidenceBand";
import SolutionsSection from "@/components/SolutionsSection";
import PentaSection from "@/components/PentaSection";
import ImpactSection from "@/components/ImpactSection";
import OxLearningSection from "@/components/OxLearningSection";
import TeamSection from "@/components/TeamSection";
import AlliesSection from "@/components/AlliesSection";
import ContactSection from "@/components/ContactSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        OxLER
      </a>
      <Navbar />
      <main id="contenido">
        <HeroSection />
        <EvidenceBand />
        <SolutionsSection />
        <PentaSection />
        <ImpactSection />
        <OxLearningSection />
        <TeamSection />
        <AlliesSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
};

export default Index;
