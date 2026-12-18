import FreeBookForm from "@/components/freeBook/FreeBookForm";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FiBook, FiTrendingUp, FiSun } from "react-icons/fi";

export const metadata = {
  title: "Get Your Free Resource Book | Greenery Institute",
  description: "Download our comprehensive guide to building a successful career in the renewable energy sector.",
};

export default function FreeBookPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
              The Blueprint for a Career in{" "}
              <span className="text-brand-forest">Renewable Energy.</span>
            </h1>

            <p className="text-lg text-brand-charcoal/75 leading-relaxed font-normal mb-10 max-w-xl">
              Bangladesh is undergoing a massive green energy transformation. Whether you are an engineering graduate, an entrepreneur, or looking to transition into clean tech, this exclusive digital book provides the roadmap you need to succeed.
            </p>

            <ScrollReveal>
              <div className="space-y-6 mb-10">
              <h3 className="text-xl font-semibold text-brand-charcoal">What you will learn inside:</h3>

              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                  <FiSun className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-brand-charcoal">Solar PV Market Landscape</h4>
                  <p className="text-sm text-brand-charcoal/75 mt-1">
                    Understand the current demand, national grid policies, and net-metering opportunities in Bangladesh.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                  <FiTrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-brand-charcoal">High-Income Career Paths</h4>
                  <p className="text-sm text-brand-charcoal/75 mt-1">
                    Discover the exact technical skills EPC companies and utility developers are actively hiring for right now.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-forest shrink-0">
                  <FiBook className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-brand-charcoal">Technical Skill Roadmaps</h4>
                  <p className="text-sm text-brand-charcoal/75 mt-1">
                    A step-by-step guide to mastering PV system design, BESS integration, and financial feasibility modeling.
                  </p>
                </div>
              </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div className="relative">
              <FreeBookForm />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
