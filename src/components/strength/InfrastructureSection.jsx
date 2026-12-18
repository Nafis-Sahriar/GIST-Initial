"use client";

import { useState } from "react";
import { FiMapPin, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const images = [
  "https://res.cloudinary.com/rpl43irf/image/upload/v1784973011/daffodil-smart-city_mvo3q3.png",
  "https://res.cloudinary.com/rpl43irf/image/upload/v1784973016/expo-smart-cities_nogjwb.png",
];

const infrastructureData = [
  {
    title: "Campus 1 — DIU Ashulia Smart City",
    status: "OPERATIONAL",
    statusColor: "text-brand-forest bg-brand-sage/60 border-brand-sage",
    location: "Daffodil Smart City, Ashulia, Savar, Dhaka",
    description:
      "All classroom instruction, laboratory sessions, PVsyst training and EV charger commissioning. The campus itself partially runs on solar generation.",
    features: [
      { label: "SOLAR ROOFTOP", value: "Fully operational demo PV — mono & bifacial LESSO modules, hybrid inverters, live monitoring" },
      { label: "EV STATION", value: "On-campus BYD-supplied AC/DC charger hardware for Days 13–14 commissioning" },
      { label: "SIMULATION LABS", value: "PVsyst-equipped computer labs, panel wiring stations, BMS test benches, safety rigs" },
      { label: "LECTURE FACILITIES", value: "State-of-the-art smart classrooms with A/V systems and demonstration areas" },
      { label: "SAFETY EQUIPMENT", value: "Full PPE — arc flash suits, insulation gloves, safety goggles, lockout/tagout kits" },
    ],
  },
  {
    title: "Campus 2 — Urban Campus (Planned)",
    status: "PLANNED",
    statusColor: "text-brand-charcoal/75 bg-brand-ivory border-brand-sage",
    location: "Plot 24 & 26, Canyon Tower, Sonargaon Janapath Rd, Dhaka 1230",
    description:
      "A second urban campus designed for working professionals, corporate training clients and government staff requiring metropolitan access. Weekend and evening programs.",
    features: [
      { label: "PROGRAMS", value: "Weekend & evening batches for working schedules" },
      { label: "TARGET AUDIENCE", value: "Corporate clients, government staff, mid-career professionals" },
    ],
  },
  {
    title: "Industrial Training Facility — Gazipur",
    status: "OPERATIONAL",
    statusColor: "text-brand-forest bg-brand-sage/60 border-brand-sage",
    location: "GESL, 21 Biprabartha, Gazipur Sadar, Gazipur-1700",
    description:
      "Where theory meets industry at full scale. GESL's operational plant — one of Bangladesh's most compliant and technologically advanced industrial operations.",
    features: [
      { label: "INDUSTRIAL PLANT", value: "Live commercial solar installation, operational PV arrays, full monitoring systems" },
      { label: "EV CHARGER ASSEMBLY", value: "Working assembly floor — hands-on hardware interaction and commissioning practice" },
      { label: "BATTERY LAB", value: "LFP and Li-ion systems, BMS test equipment, safety demonstration area" },
      { label: "VISIT PROTOCOL", value: "Guided by senior engineers — live audit, blueprint review, Q&A" },
    ],
  },
  {
    title: "Flagship R&D Laboratory — Expo Industrial Park",
    status: "PLANNED",
    statusColor: "text-brand-charcoal/75 bg-brand-ivory border-brand-sage",
    location: "Expo Industrial Park, Kanchpur",
    description:
      "The most transformative element in Greenery's roadmap, operated by Expo Accessories Ltd. — a Livenza Group concern. Will become the gold standard for polytechnic-level technical education in Bangladesh.",
    features: [
      { label: "ENERGY SOURCE", value: "100% renewable energy by design" },
      { label: "FOCUS", value: "Advanced research, prototype testing, industry-academia collaboration" },
    ],
  },
];

export default function InfrastructureSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="infrastructure" className="pt-28 md:pt-32 pb-16 md:pb-24 bg-brand-ivory scroll-mt-20">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Infrastructure
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
            World-class campuses, <br className="hidden sm:block" />
            labs & <span className="text-brand-forest">industrial facilities.</span>
          </h2>
          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed">
            Greenery Institute of Science & Technology has made a deliberate and significant investment in physical learning environments that match the ambition of its educational vision.
          </p>
        </div>

        {/* Image Slider Container */}
        <div className="relative w-full aspect-[16/9] md:aspect-[16/8] lg:aspect-[16/7] rounded-2xl overflow-hidden border border-brand-sage shadow-xs mb-10 md:mb-16 group">
          {images.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <img
                src={img}
                alt={`Infrastructure slide ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-11 md:w-11 flex items-center justify-center rounded-lg bg-brand-white/95 text-brand-charcoal border border-brand-sage shadow-xs hover:bg-brand-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
            aria-label="Previous slide"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 md:h-11 md:w-11 flex items-center justify-center rounded-lg bg-brand-white/95 text-brand-charcoal border border-brand-sage shadow-xs hover:bg-brand-white transition-all opacity-100 md:opacity-0 md:group-hover:opacity-100"
            aria-label="Next slide"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`transition-all duration-200 rounded-full ${
                  index === currentSlide ? "w-8 h-2 bg-brand-gold" : "w-2 h-2 bg-brand-white/70 hover:bg-brand-white"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Data Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          {infrastructureData.map((data, idx) => (
            <div
              key={idx}
              className="bg-brand-white border border-brand-sage rounded-xl p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <h3 className="text-xl sm:text-2xl font-semibold text-brand-charcoal leading-snug pr-4">
                  {data.title}
                </h3>
                <span
                  className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap border ${data.statusColor}`}
                >
                  {data.status}
                </span>
              </div>

              <div className="flex items-start gap-2 text-brand-charcoal/65 mb-6">
                <FiMapPin className="w-4 h-4 shrink-0 mt-0.5 text-brand-forest" />
                <p className="text-sm font-medium">{data.location}</p>
              </div>

              <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-8 font-normal">
                {data.description}
              </p>

              <div className="mt-auto pt-6 border-t border-brand-sage">
                <ul className="space-y-4">
                  {data.features.map((feature, fIdx) => (
                    <li key={fIdx} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-start">
                      <div className="sm:col-span-4 lg:col-span-5">
                        <span className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider">
                          {feature.label}
                        </span>
                      </div>
                      <div className="sm:col-span-8 lg:col-span-7">
                        <p className="text-sm text-brand-charcoal/80 leading-relaxed">
                          {feature.value}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
