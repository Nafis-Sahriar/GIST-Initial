import { FiBookOpen, FiTool, FiCpu, FiMap, FiAward } from "react-icons/fi";
import { RiDoubleQuotesL } from "react-icons/ri";

export default function Ecosystem() {
  return (
    <section className="py-24 bg-brand-white border-b border-brand-sage overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Engineering Ecosystem
          </p>

          <h2 className="text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
            Where learning becomes <br className="hidden sm:block" />
            <span className="text-brand-forest">doing.</span>
          </h2>

          <p className="text-base text-brand-charcoal/75 leading-relaxed font-normal">
            Greenery Institute of Science & Technology was never designed to be a classroom. It was designed to be an ecosystem — a complete, integrated environment where every student moves from curiosity to confidence through five deliberate stages.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-12">
          <div className="bg-brand-white border border-brand-sage hover:border-brand-forest/40 p-6 rounded-xl shadow-xs transition-colors duration-200 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiBookOpen className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-forest bg-brand-sage/60 px-2 py-0.5 rounded-md">
                01
              </span>
            </div>
            <h3 className="text-base font-semibold text-brand-charcoal mb-3">Foundation Learning</h3>
            <p className="text-[13px] text-brand-charcoal/75 leading-relaxed mt-auto">
              Structured classroom instruction on the global energy framework, Bangladesh&apos;s RE policy, solar PV fundamentals and EV principles. Cohorts of 20-30 with expert industry instructors.
            </p>
          </div>

          <div className="bg-brand-white border border-brand-sage hover:border-brand-forest/40 p-6 rounded-xl shadow-xs transition-colors duration-200 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiTool className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-forest bg-brand-sage/60 px-2 py-0.5 rounded-md">
                02
              </span>
            </div>
            <h3 className="text-base font-semibold text-brand-charcoal mb-3">Hands-On Laboratory</h3>
            <p className="text-[13px] text-brand-charcoal/75 leading-relaxed mt-auto">
              Real LESSO Solar modules, MC4 connectors, cable crimping, inverter configuration and complete PV wiring on the DIU Ashulia solar demo rooftop — a live installation students can touch.
            </p>
          </div>

          <div className="bg-brand-white border border-brand-sage hover:border-brand-forest/40 p-6 rounded-xl shadow-xs transition-colors duration-200 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiCpu className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-forest bg-brand-sage/60 px-2 py-0.5 rounded-md">
                03
              </span>
            </div>
            <h3 className="text-base font-semibold text-brand-charcoal mb-3">Digital Simulation</h3>
            <p className="text-[13px] text-brand-charcoal/75 leading-relaxed mt-auto">
              Professional-grade PVsyst 7.x simulations: design complete PV plants, model shading, calculate yield and produce economic reports — the exact outputs employers request.
            </p>
          </div>

          <div className="bg-brand-white border border-brand-sage hover:border-brand-forest/40 p-6 rounded-xl shadow-xs transition-colors duration-200 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiMap className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-forest bg-brand-sage/60 px-2 py-0.5 rounded-md">
                04
              </span>
            </div>
            <h3 className="text-base font-semibold text-brand-charcoal mb-3">Industrial Site Visit</h3>
            <p className="text-[13px] text-brand-charcoal/75 leading-relaxed mt-auto">
              Day 12 transformation: the cohort visits GESL&apos;s live Gazipur industrial facility. Senior engineers walk students through live audits, blueprint reviews and commissioning.
            </p>
          </div>

          <div className="bg-brand-white border border-brand-sage hover:border-brand-forest/40 p-6 rounded-xl shadow-xs transition-colors duration-200 flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage flex items-center justify-center text-brand-forest">
                <FiAward className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-brand-forest bg-brand-sage/60 px-2 py-0.5 rounded-md">
                05
              </span>
            </div>
            <h3 className="text-base font-semibold text-brand-charcoal mb-3">EV Commissioning & Placement</h3>
            <p className="text-[13px] text-brand-charcoal/75 leading-relaxed mt-auto">
              BYD-certified trainers lead full EV charger commissioning. Capstone business pitch to industry evaluators. Internationally verifiable certifications + Skill.Jobs employer access.
            </p>
          </div>
        </div>

        <div className="bg-brand-white border border-brand-sage border-l-4 border-l-brand-gold rounded-2xl p-8 sm:p-10 shadow-xs">
          <RiDoubleQuotesL className="w-9 h-9 text-brand-forest mb-6" />

          <p className="text-xl sm:text-2xl font-medium text-brand-charcoal leading-snug mb-6 max-w-4xl">
            &quot;The 14-day program was the most practical and industry-relevant training I have ever attended. I received a job offer before the program even ended.&quot;
          </p>

          <p className="text-xs font-semibold text-brand-forest tracking-wide uppercase">
            — Electrical Engineering Graduate · Inaugural Batch 2026
          </p>
        </div>
      </div>
    </section>
  );
}
