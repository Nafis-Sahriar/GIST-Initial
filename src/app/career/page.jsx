import { FiBriefcase, FiAward } from "react-icons/fi";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Career Pathways | GIST",
  description: "Where our graduates go. Explore career tracks and compensation landscapes for green energy professionals.",
};

const careerTracks = [
  "Solar PV System Design Assistant",
  "Battery Storage Systems Technician",
  "Renewable Energy Project Coordinator",
  "Green Building Energy Auditor",
  "EV Service & Maintenance Technician",
  "BESS Integration Specialist",
  "EV Charging Station Fleet Manager",
  "Solar Site Survey Engineer",
  "Clean-Tech Entrepreneur",
  "Solar O&M Field Technician",
  "Renewable Energy Trainer / Instructor",
  "Smart Grid & IoT Energy Analyst",
];

const salaryLandscape = [
  { role: "Solar PV Design Engineer", range: "BDT 30,000 – 80,000 / month" },
  { role: "EV Charging Specialist", range: "20–40% premium over peers" },
  { role: "BESS Technician", range: "BDT 35,000 – 90,000 / month" },
  { role: "Solar Project Coordinator", range: "BDT 40,000 – 1,00,000 / month" },
  { role: "Green Building Auditor", range: "BDT 35,000 – 75,000 / month" },
  { role: "Clean-Tech Entrepreneur", range: "BDT 5,00,000+ / month potential" },
];

export default function CareerPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-white text-brand-charcoal selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16 sm:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Career Pathways
          </p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-brand-charcoal">
            Where our graduates <span className="text-brand-forest">go.</span>
          </h1>

          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal max-w-2xl">
            Every module is mapped to real employment requirements drawn directly from our industry partner network — ensuring graduates enter the job market with exactly the skills employers need today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <ScrollReveal>
            <div>
              <h2 className="text-2xl font-semibold text-brand-charcoal mb-6 lg:mb-8 border-b border-brand-sage pb-4">
                Career Tracks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {careerTracks.map((track, idx) => (
                  <div
                    key={idx}
                    className="bg-brand-ivory border border-brand-sage rounded-xl p-4 sm:p-5 flex items-center gap-4 hover:border-brand-forest/40 transition-colors duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                      <FiBriefcase className="w-4 h-4" />
                    </div>
                    <p className="text-sm font-medium text-brand-charcoal leading-snug">
                      {track}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="h-full">
            <div className="flex flex-col h-full">
              <h2 className="text-2xl font-semibold text-brand-charcoal mb-6 lg:mb-8 border-b border-brand-sage pb-4">
                Salary & Compensation Landscape
              </h2>

              <div className="flex flex-col gap-3 sm:gap-4 mb-8">
                {salaryLandscape.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-brand-ivory border border-brand-sage rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:border-brand-forest/40 transition-colors duration-200"
                  >
                    <p className="text-base font-semibold text-brand-charcoal">
                      {item.role}
                    </p>
                    <p className="text-sm font-semibold text-brand-forest sm:text-right">
                      {item.range}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-auto bg-brand-ivory border border-brand-sage border-l-4 border-l-brand-gold rounded-2xl p-8 sm:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <FiAward className="w-5 h-5 text-brand-forest" />
                  <h3 className="text-xs font-semibold text-brand-forest uppercase tracking-[0.15em]">
                    Vendor-Certified Advantage
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed font-normal">
                  Every graduate of the 14-day program receives vendor-certified completion certificates from{" "}
                  <span className="text-brand-charcoal font-semibold">
                    GESL, LESSO Solar, ZERO Technology, ITEL Energy, FOX inverter, HVAC Solution, BYD and Skill.jobs
                  </span>{" "}
                  (A concern of Daffodil Group). Credentials are internationally verifiable across Bangladesh and ASEAN, with ILO-aligned recognition targeted by 2029.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
