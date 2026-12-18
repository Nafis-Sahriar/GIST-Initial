import Link from "next/link";

export default function OriginStoryShort() {
  return (
    <section className="py-24 bg-brand-white border-b border-brand-sage overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          <div className="flex flex-col items-start text-left">
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
              How a vision became <br />
              <span className="text-brand-forest">an institution.</span>
            </h2>

            <p className="text-base text-brand-charcoal/75 leading-relaxed font-normal max-w-lg">
              Every institution that changes a nation begins with a single,
              restless question. For Sanjid Shahnoor, that question arrived
              during his university years: why is the world changing so fast in
              solar, EVs and green technology — and why is Bangladesh being left
              behind?
            </p>

            <Link
              href="/about/origin-story"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors duration-200 mt-10"
            >
              <span>Read Full Origin Story</span>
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

          <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full">
            <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
              <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">
                3
              </h3>
              <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                Global Tech Giants as Partners
              </p>
            </div>

            <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
              <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">
                2
              </h3>
              <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                Companies Founded in Canada
              </p>
            </div>

            <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
              <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">
                30,000+
              </h3>
              <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                Technicians Needed by 2030
              </p>
            </div>

            <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
              <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">
                2026
              </h3>
              <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                Year of Greenery&apos;s Launch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
