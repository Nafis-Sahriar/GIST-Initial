import Link from "next/link";
import { FiCheckCircle } from "react-icons/fi";

export default function FlagshipTeaser() {
  const highlights = [
    "Hands-on industrial laboratory exposure at the Gazipur facility.",
    "Professional-grade PVsyst 7.x software simulation mastery.",
    "Live EV charger commissioning with BYD-certified trainers.",
    "Vendor-certified credentials from LESSO Solar and BYD.",
  ];

  return (
    <section className="py-24 bg-brand-white border-b border-brand-sage">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="rounded-2xl border border-brand-sage bg-brand-white p-6 sm:p-10 lg:p-14 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                The Flagship Program
              </p>

              <h2 className="mb-6 text-3xl font-semibold leading-[1.15] tracking-tight text-brand-charcoal md:text-4xl lg:text-5xl">
                The 14-Day Solar PV & EV Charger <br className="hidden lg:block" />
                <span className="text-brand-forest">professional training.</span>
              </h2>

              <p className="mb-8 max-w-xl text-base leading-relaxed text-brand-charcoal/75">
                Bangladesh&apos;s most comprehensive short-course certification
                in renewable energy. Thirteen classroom, laboratory, and
                software design days culminating in a live industrial site visit
                and EV charger commissioning.
              </p>

              <Link
                href="/flagship-program"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors duration-200"
              >
                <span>Full Program Details</span>
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>

            <div className="rounded-xl border border-brand-sage bg-brand-ivory/50 p-6 sm:p-8 shadow-xs">
              <h3 className="mb-6 text-xl font-semibold text-brand-charcoal">
                Program Highlights
              </h3>

              <ul className="space-y-4">
                {highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-3.5">
                    <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" />
                    <span className="text-sm leading-relaxed text-brand-charcoal/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-xl border border-brand-sage border-l-4 border-l-brand-gold bg-brand-white px-5 py-4">
                <p className="text-sm font-medium text-brand-charcoal/85">
                  Learn from{" "}
                  <span className="font-semibold text-brand-forest">
                    industry experts
                  </span>{" "}
                  using real commercial equipment, vendor-backed curriculum, and
                  live industrial case studies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
