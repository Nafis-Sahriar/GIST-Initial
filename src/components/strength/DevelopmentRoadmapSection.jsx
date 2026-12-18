import { FiCheck, FiCompass } from "react-icons/fi";

const roadmapYears = [
  {
    year: "2026",
    title: "Launch & Foundation",
    description:
      "19 May launch ceremony · DIU Ashulia campus operational · LESSO Solar & BYD certifications active · inaugural batch trained · advisory board formed.",
  },
  {
    year: "2027",
    title: "Expansion",
    description:
      "Uttara urban campus opens · Tier 1 short certifications scale · 1,000+ graduates trained · Skill.Jobs placement network fully integrated.",
  },
  {
    year: "2028",
    title: "Diploma Programs",
    description:
      "BTEB-approved Renewable Energy & EV Technology diplomas launch · Green Building Technology diploma · 2,500+ cumulative graduates.",
  },
  {
    year: "2029",
    title: "International Recognition",
    description:
      "ILO-aligned credential recognition · ASEAN partnerships · advanced SCADA & IoT programs · 3,500+ cumulative graduates.",
  },
  {
    year: "2030",
    title: "National Leadership",
    description:
      "Expo Industrial Park flagship R&D laboratory operational · 5,000+ certified green energy professionals trained · regional hub for ASEAN green education.",
  },
];

const policyAlignments = [
  [
    "Bangladesh National Solar Energy Roadmap and SREDA targets",
    "Bangladesh EV Policy 2023 and BRTA guidelines for EV infrastructure",
    "SDG 4 (Quality Education) and SDG 7 (Affordable & Clean Energy)",
  ],
  [
    "National Skills Development Policy framework and NSDA guidelines",
    "Technical and Vocational Education and Training (TVET) sector priorities",
    "Bangladesh's 8th Five Year Plan targets for green human capital",
  ],
];

export default function DevelopmentRoadmapSection() {
  return (
    <section
      id="development-roadmap"
      className="min-h-screen py-16 md:py-20 bg-brand-ivory text-brand-charcoal scroll-mt-14 border-t border-brand-sage flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center">
        <div className="max-w-3xl mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-3">
            Development Roadmap
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-brand-charcoal">
            From launch to{" "}
            <span className="text-brand-forest">national leadership · 2026 – 2030.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5 mb-6">
          {roadmapYears.map((item, idx) => (
            <div
              key={idx}
              className="bg-brand-white border border-brand-sage border-t-2 border-t-brand-gold rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-start"
            >
              <span className="inline-flex w-fit items-center justify-center px-2.5 py-0.5 rounded-md bg-brand-forest text-brand-white text-xs font-semibold tracking-wider mb-3">
                {item.year}
              </span>

              <h3 className="text-base font-semibold text-brand-charcoal mb-2 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-brand-charcoal/75 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-brand-white border border-brand-sage rounded-xl p-6 lg:p-8 shadow-xs">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-brand-ivory border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
              <FiCompass className="w-4 h-4" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-brand-charcoal">
              Government & Policy Alignment
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
            {policyAlignments.map((col, colIdx) => (
              <ul key={colIdx} className="space-y-2.5">
                {col.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
