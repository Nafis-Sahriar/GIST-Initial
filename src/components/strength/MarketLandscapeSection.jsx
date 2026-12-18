import { FiSun, FiZap, FiTarget, FiCheck } from "react-icons/fi";

const topStats = [
  { value: "40%", label: "RE TARGET BY 2041" },
  { value: "6M+", label: "SOLAR HOME SYSTEMS DEPLOYED" },
  { value: "100K+", label: "EVS PROJECTED IN DHAKA BY 2028" },
  { value: "<2,000", label: "CURRENTLY CERTIFIED SOLAR PROS" },
];

const solarHighlights = [
  "6+ million Solar Home Systems deployed — largest off-grid program in the world",
  "Grid-connected solar capacity growing 30–40% annually with major utility-scale projects",
  "Net metering policy lets residential & commercial owners export surplus power to BPDB",
  "100+ private solar installation companies in Bangladesh, combined capacity 500+ MW",
  "World Bank, ADB & IFC committed USD 2 billion+ in renewable energy financing through 2030",
  "SREDA mandates renewable integration for new industrial facilities above defined threshold",
];

const evHighlights = [
  "EV Policy 2023: import duties waived, EV lanes mandated, public fleets electric by 2030",
  "500,000+ three-wheeler EVs already on Bangladesh's roads",
  "BYD, Tata and Hyundai establishing official dealer and service networks",
  "BPDB pilot for 200 public EV charging stations across Dhaka, Chittagong, Sylhet",
  "Runner Group & Noor Autos training the next generation of EV charging technicians",
];

const skillsGapStats = [
  { label: "SOLAR TECHNICIANS NEEDED BY 2030", value: "30,000+ (SREDA estimate)" },
  { label: "EV CHARGING SPECIALISTS NEEDED", value: "5,000+ for Dhaka alone" },
  { label: "CURRENT CERTIFIED SOLAR PROS", value: "Fewer than 2,000 in Bangladesh" },
  { label: "ANNUAL TRAINING CAPACITY (PRE-2026)", value: "Under 500 across all institutions" },
  { label: "GREENERY TARGET (2030)", value: "5,000+ certified professionals trained" },
];

export default function MarketLandscapeSection() {
  return (
    <section
      id="market-landscape"
      className="py-24 bg-brand-white text-brand-charcoal selection:bg-brand-forest selection:text-brand-white scroll-mt-20 border-t border-brand-sage"
    >
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <p className="text-xs font-semibold text-brand-forest uppercase tracking-[0.15em] mb-4">
            Market Landscape
          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight mb-6 text-brand-charcoal">
            The market, the opportunity,{" "}
            <span className="text-brand-forest">the urgency.</span>
          </h2>

          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            Bangladesh is at an inflection point. The decisions made in the next five years will determine whether this nation leads or follows the global green energy revolution.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
          {topStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold rounded-xl p-5 sm:p-6 hover:border-brand-forest/40 transition-colors duration-200"
            >
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-forest mb-2 leading-tight">
                {stat.value}
              </h3>
              <p className="text-[11px] sm:text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8 sm:mb-10">
          <div className="bg-brand-ivory border border-brand-sage rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center">
                  <FiSun className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-brand-charcoal">
                  Solar PV Market Highlights
                </h3>
              </div>

              <ul className="space-y-4">
                {solarHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-1" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-brand-ivory border border-brand-sage rounded-xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center">
                  <FiZap className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-brand-charcoal">
                  The EV Revolution
                </h3>
              </div>

              <ul className="space-y-4">
                {evHighlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-1" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center">
              <FiTarget className="w-5 h-5" />
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-brand-charcoal">
              The Critical Skills Gap
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {skillsGapStats.map((item, idx) => (
              <div
                key={idx}
                className="bg-brand-white border border-brand-sage rounded-xl p-5 flex flex-col justify-between shadow-xs"
              >
                <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mb-3 leading-snug">
                  {item.label}
                </p>
                <p className="text-base sm:text-lg font-semibold text-brand-charcoal leading-tight">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-brand-sage">
            <p className="text-xs sm:text-sm italic text-brand-charcoal/75 font-normal leading-relaxed text-center sm:text-left">
              This skills gap is not merely a market opportunity. It is a national emergency — one that every Greenery Institute of Science & Technology graduate helps solve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
