import DevelopmentRoadmapSection from "@/components/strength/DevelopmentRoadmapSection";
import GovernanceSection from "@/components/strength/GovernanceSection";
import MarketLandscapeSection from "@/components/strength/MarketLandscapeSection";
import SustainabilitySection from "@/components/strength/SustainabilitySection";
import TechnicalGlossarySection from "@/components/strength/TechnicalGlossarySection";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Page() {
  return (
    <div>
      <MarketLandscapeSection />
      <ScrollReveal>
        <GovernanceSection />
      </ScrollReveal>
      <ScrollReveal>
        <SustainabilitySection />
      </ScrollReveal>
      <ScrollReveal>
        <DevelopmentRoadmapSection />
      </ScrollReveal>
      <ScrollReveal>
        <TechnicalGlossarySection />
      </ScrollReveal>
    </div>
  );
}
