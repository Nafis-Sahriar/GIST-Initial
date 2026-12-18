import { FaLeaf } from "react-icons/fa";
import { FiCheck, FiUsers } from "react-icons/fi";

const environmentalCommitments = [
  "DIU Ashulia campus partially powered by on-site solar generation",
  "Zero-waste training practices — digital documentation over physical materials",
  "Industrial site visits coordinated to minimize transportation emissions",
  "Equipment selection prioritizes energy-efficient, long-lifecycle vendors",
  "Expo Industrial Park R&D lab will operate on 100% renewable energy by design",
];

const socialResponsibilities = [
  "Active gender inclusion — encouraging women in all technical programs",
  "Scholarship and fee-waiver programs for meritorious low-income students",
  "NGO partnerships extending green skills training to underserved communities",
  "Graduate mentorship prioritizes socially impactful ventures in rural electrification",
];

const sdgGoals = [
  { code: "SDG 4", title: "Quality Education" },
  { code: "SDG 7", title: "Affordable & Clean Energy" },
  { code: "SDG 8", title: "Decent Work & Economic Growth" },
  { code: "SDG 9", title: "Industry, Innovation & Infrastructure" },
  { code: "SDG 13", title: "Climate Action" },
  { code: "SDG 17", title: "Partnerships for the Goals" },
];

export default function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="min-h-screen py-16 md:py-20 bg-brand-white text-brand-charcoal scroll-mt-14 border-t border-brand-sage flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center">
        <div className="max-w-3xl mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-3">
            Sustainability
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-brand-charcoal">
            Education aligned with{" "}
            <span className="text-brand-forest">the planet&apos;s future.</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed font-normal">
            Sustainability is not a subject we teach — it is a principle we embody in every aspect of our institutional operations and educational philosophy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-brand-ivory border border-brand-sage rounded-xl p-6 lg:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                  <FaLeaf className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal">
                  Environmental Commitment
                </h3>
              </div>

              <ul className="space-y-2.5">
                {environmentalCommitments.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-brand-ivory border border-brand-sage rounded-xl p-6 lg:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-brand-white border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                  <FiUsers className="w-4 h-4" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal">
                  Social Responsibility
                </h3>
              </div>

              <ul className="space-y-2.5">
                {socialResponsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-4">
            <h3 className="text-lg font-semibold text-brand-charcoal">UN SDG Alignment</h3>
            <p className="text-xs text-brand-charcoal/65 font-normal">
              Directly contributing to 6 United Nations Sustainable Development Goals.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {sdgGoals.map((sdg, idx) => (
              <div
                key={idx}
                className="rounded-xl p-4 bg-brand-forest text-brand-white flex flex-col justify-between min-h-[90px] border border-brand-gold/25"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-white/80 mb-1.5">
                  {sdg.code}
                </span>
                <p className="text-xs font-semibold leading-snug">{sdg.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
