import Banner from "@/components/homepage/Banner";
import CampusPartnerSpotlight from "@/components/homepage/CampusPartnerSpotlight";
import CompletedBatchesSection from "@/components/homepage/CompletedBatchesSection";
import Ecosystem from "@/components/homepage/Ecosystem";
import FeaturedCoursesSection from "@/components/homepage/FeaturedCoursesSection";
import FeaturedCurriculum from "@/components/homepage/FeaturedCurriculum";
import FlagshipTeaser from "@/components/homepage/FlagshipTeaser";
import Foreword from "@/components/homepage/Foreword";
import GraduationGallery from "@/components/homepage/GraduationGallery";
import MobileQuickNav from "@/components/homepage/MobileQuickNav";
import OriginStoryShort from "@/components/homepage/OriginStoryShort";
import PartnerBrandsMarquee from "@/components/homepage/PartnerBrandsMarquee";
import TestimonialSection from "@/components/homepage/TestimonialSection";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="">
      <Banner />
      <ScrollReveal>
        <FeaturedCoursesSection />
      </ScrollReveal>
      <ScrollReveal>
        <Foreword />
      </ScrollReveal>
      <ScrollReveal>
        <FlagshipTeaser />
      </ScrollReveal>
      <ScrollReveal className="md:hidden">
        <MobileQuickNav />
      </ScrollReveal>
      <ScrollReveal>
        <CampusPartnerSpotlight />
      </ScrollReveal>
      <ScrollReveal>
        <PartnerBrandsMarquee />
      </ScrollReveal>
      <ScrollReveal>
        <CompletedBatchesSection />
      </ScrollReveal>
      <ScrollReveal>
        <GraduationGallery />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialSection />
      </ScrollReveal>
      <ScrollReveal>
        <OriginStoryShort />
      </ScrollReveal>
      <ScrollReveal>
        <Ecosystem />
      </ScrollReveal>
      <ScrollReveal>
        <FeaturedCurriculum />
      </ScrollReveal>
    </div>
  );
}
