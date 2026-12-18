"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const glossaryTerms = [
  { term: "PV (Photovoltaic)", definition: "Technology converting sunlight directly into electricity using semiconductor materials — the foundation of all solar panel systems." },
  { term: "PVsyst", definition: "Industry-standard software for design, simulation and analysis of PV systems from small rooftop to large utility-scale installations." },
  { term: "MPPT", definition: "Maximum Power Point Tracking — algorithm extracting maximum possible power from solar panels under varying light conditions." },
  { term: "Net Metering", definition: "Billing mechanism allowing solar owners to export surplus electricity to the grid and receive credit on electricity bills." },
  { term: "BOS (Balance of System)", definition: "All components of a solar installation other than panels — inverters, mounting, wiring, breakers and monitoring." },
  { term: "Bifacial Module", definition: "Solar panel generating electricity from both front and rear surfaces, capturing reflected light from the ground or roof." },
  { term: "TOPCon", definition: "Tunnel Oxide Passivated Contact — advanced solar cell technology achieving higher efficiency (22%+) than standard PERC cells." },
  { term: "BESS", definition: "Battery Energy Storage System — stores electrical energy in batteries for later use, commonly paired with solar PV." },
  { term: "BMS", definition: "Battery Management System — electronic system monitoring and controlling a battery pack (cell balancing, SOC, temperature, safety)." },
  { term: "LFP", definition: "Lithium Iron Phosphate — battery chemistry with excellent cycle life, thermal stability and safety, widely used in EVs and storage." },
  { term: "CCS", definition: "Combined Charging System — the most widely adopted international standard for DC fast charging, used by BYD and most major automakers." },
  { term: "EV", definition: "Electric Vehicle — a vehicle powered entirely or partially by electric motors drawing energy from rechargeable battery packs." },
  { term: "DC Fast Charging", definition: "Direct current fast charging delivering power directly to the EV battery, bypassing the on-board charger — 50–350 kW." },
  { term: "SREDA", definition: "Sustainable and Renewable Energy Development Authority — Bangladesh's government agency promoting and regulating renewable energy." },
  { term: "BPDB", definition: "Bangladesh Power Development Board — state-owned utility responsible for electricity generation, transmission and distribution." },
  { term: "EPC", definition: "Engineering, Procurement & Construction — project delivery model where a single contractor handles design, procurement and build." },
  { term: "BOQ", definition: "Bill of Quantities — document itemizing all materials, quantities and costs for pricing and procurement in construction projects." },
  { term: "VRF System", definition: "Variable Refrigerant Flow — advanced HVAC system using refrigerant to heat or cool multiple zones with high energy efficiency." },
  { term: "NSDA", definition: "National Skills Development Authority — Bangladesh's statutory body overseeing skills development and vocational training quality." },
  { term: "BTEB", definition: "Bangladesh Technical Education Board — regulatory authority for technical and vocational education qualifications in Bangladesh." },
];

export default function TechnicalGlossarySection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="technical-glossary"
      className="min-h-screen py-16 md:py-20 bg-brand-white text-brand-charcoal scroll-mt-14 border-t border-brand-sage flex items-center"
    >
      <div className="w-[90%] max-w-7xl mx-auto flex flex-col justify-center h-full">
        <div className="max-w-3xl mb-8 md:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-3">
            Technical Glossary
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15] tracking-tight mb-2 text-brand-charcoal">
            Key terms every{" "}
            <span className="text-brand-forest">green engineer should know.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {glossaryTerms.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`bg-brand-ivory/50 border transition-colors duration-200 rounded-xl overflow-hidden ${
                  isOpen ? "border-brand-forest bg-brand-white shadow-xs" : "border-brand-sage hover:border-brand-forest/40"
                }`}
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-brand-forest pr-4">
                    {item.term}
                  </span>
                  <div
                    className={`shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                      isOpen ? "bg-brand-forest text-brand-white" : "bg-brand-white text-brand-charcoal/60 border border-brand-sage"
                    }`}
                  >
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed font-normal px-4 sm:px-5 pb-4 sm:pb-5">
                      {item.definition}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
