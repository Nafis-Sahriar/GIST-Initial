import { FiCheck, FiShield } from "react-icons/fi";

const boardFunctions = [
  "Strategic direction setting for curriculum, partnerships and institutional growth",
  "Industry advisory on skills gaps, emerging technologies and employment trends",
  "Quality assurance oversight of training delivery and graduate outcomes",
  "Facilitation of industry internships, site visits and practical experience placements",
  "Review and recommendation of new program areas aligned with market evolution",
  "Liaison with government bodies, regulatory authorities and international organizations",
  "Financial oversight and institutional sustainability planning",
  "Alumni network development and graduate career tracking",
];

const industryCommitments = [
  {
    org: "Daffodil International University",
    detail: "MoU — campus-based training at Ashulia; academic credentialing; facility access",
  },
  {
    org: "LESSO Solar",
    detail: "Vendor certification program; certified solar modules; technical instructors for all PV modules",
  },
  {
    org: "BYD & Noor Autos",
    detail: "EV charger hardware for Days 13–14; BYD-certified trainers; vendor certificates",
  },
  {
    org: "Skill.jobs(A concern of Daffodil Group)",
    detail: "Program organization; learner enrollment; placement via 10,000+ employer network",
  },
  {
    org: "Livenza Group",
    detail: "HR expertise; compliance advisory; industrial mentorship; Gazipur facility access",
  },
];

export default function GovernanceSection() {
  return (
    <section
      id="governance"
      className="min-h-screen py-16 md:py-20 bg-brand-ivory text-brand-charcoal scroll-mt-14 border-t border-brand-sage flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center h-full">
        <div className="max-w-3xl mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-3">
            Governance
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-3 text-brand-charcoal">
            Steering committee &{" "}
            <span className="text-brand-forest">institutional oversight.</span>
          </h2>

          <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed font-normal">
            Greenery Institute of Science & Technology operates under a robust governance architecture anchored by a high-level Steering Committee and Advisory Board.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-brand-white border border-brand-sage rounded-xl p-6 lg:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal mb-4">
                Board Functions
              </h3>

              <ul className="space-y-2.5">
                {boardFunctions.map((fn, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FiCheck className="w-4 h-4 text-brand-forest shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-xs sm:text-sm text-brand-charcoal/80 leading-relaxed font-normal">
                      {fn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-brand-white border border-brand-sage rounded-xl p-6 lg:p-8 shadow-xs">
            <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal mb-4">
              Industry Collaboration Commitments
            </h3>

            <div className="space-y-3">
              {industryCommitments.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-brand-ivory border border-brand-sage rounded-xl p-4"
                >
                  <h4 className="text-xs sm:text-sm font-semibold text-brand-forest mb-0.5">
                    {item.org}
                  </h4>
                  <p className="text-xs text-brand-charcoal/75 leading-relaxed font-normal">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-brand-white border border-brand-sage border-l-4 border-l-brand-gold rounded-xl p-6 shadow-xs flex flex-col sm:flex-row items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-brand-forest text-brand-white flex items-center justify-center shrink-0">
            <FiShield className="w-5 h-5" />
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold text-brand-charcoal mb-1">
              Regulatory Alignment
            </h3>
            <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed font-normal">
              All proposed full-diploma programs are subject to approval by{" "}
              <strong className="text-brand-charcoal font-semibold">BTEB</strong> and relevant regulatory authorities. The institute actively aligns with{" "}
              <strong className="text-brand-charcoal font-semibold">NSDA</strong> guidelines, TVET sector development priorities, and Bangladesh&apos;s{" "}
              <strong className="text-brand-charcoal font-semibold">8th Five Year Plan</strong> targets for human capital development in green sectors.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
