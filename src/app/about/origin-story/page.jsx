import ScrollReveal from "@/components/ui/ScrollReveal";

export default function OriginStoryPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-start">
          <div className="lg:col-span-7 flex flex-col">
            <h1 className="text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-8">
              How a vision became <br className="hidden sm:block" />
              <span className="text-brand-forest">an institution.</span>
            </h1>

            <ScrollReveal>
              <div className="prose prose-gray max-w-none text-brand-charcoal/75 leading-relaxed font-normal space-y-6">
              <p className="text-lg text-brand-charcoal font-medium">
                Every institution that changes a nation begins with a single, restless question. For Sanjid Shahnoor, that question arrived during his university years: why is the world changing so fast in solar, EVs and green technology — and why is Bangladesh being left behind?
              </p>

              <p>
                It was not a question born of pessimism. It was born of possibility. Sanjid looked at the global energy revolution — solar panels blanketing rooftops in China, EV stations lining Canadian highways, green factories transforming European supply chains — and saw an opportunity waiting to be claimed.
              </p>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-brand-charcoal mb-3">A Journey Across Continents</h3>
                <p className="mb-4">
                  Sanjid contacted <strong className="text-brand-charcoal font-semibold">LESSO Solar</strong> — the world&apos;s second-largest solar company. They said yes. Then <strong className="text-brand-charcoal font-semibold">ZERO Technology</strong>, the Hong Kong-and-China-based energy technology company. They said yes. Then <strong className="text-brand-charcoal font-semibold">BYD</strong>, the global EV titan, through its Canadian operations. They said yes too.
                </p>
                <p>
                  He moved to Canada, established two companies there, and immersed himself in the world&apos;s most advanced green energy markets. Bangladesh was producing qualified engineers on paper, but almost none who could demonstrate hands-on competence in solar PV or EV technology in the field. <em className="text-brand-charcoal">This was the skills gap Greenery Institute of Science & Technology was born to fill.</em>
                </p>
              </div>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-brand-charcoal mb-3">The GESL Foundation</h3>
                <p>
                  Returning to Bangladesh, Sanjid built Greenery Energy Solution Ltd into a complete clean-energy ecosystem — <strong className="text-brand-charcoal font-semibold">230+ successful installations, 20+ engineering teams nationwide</strong>, and exclusive distribution agreements with LESSO Solar and Zero Technologies. The Livenza Group anchored this vision through Expo Accessories Ltd. and Expo Industrial Park in Kanchpur — giving the institute a real-world industrial laboratory.
                </p>
              </div>

              <div className="pt-6">
                <h3 className="text-xl font-semibold text-brand-charcoal mb-3">Skill.jobs (A concern of Daffodil Group)</h3>
                <p>
                  To educate at scale, Sanjid partnered with Daffodil Group — 8 polytechnics, 2 universities and 54+ institutional concerns. Greenery Institute of Science & Technology found its first home at Daffodil International University&apos;s Ashulia Smart City campus, with a planned Uttara campus and a flagship R&D laboratory at Expo Industrial Park.
                </p>
              </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-32 w-full mt-12 lg:mt-0">
            <ScrollReveal delay={0.08}>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
                <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">3</h3>
                <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                  Global Tech Giants as Partners
                </p>
              </div>

              <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
                <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">2</h3>
                <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                  Companies Founded in Canada
                </p>
              </div>

              <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
                <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">30,000+</h3>
                <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                  Technicians Needed by 2030
                </p>
              </div>

              <div className="bg-brand-ivory border border-brand-sage border-t-2 border-t-brand-gold p-6 sm:p-8 rounded-xl shadow-xs">
                <h3 className="text-3xl sm:text-4xl font-bold text-brand-forest mb-3">2026</h3>
                <p className="text-xs font-semibold text-brand-charcoal/70 uppercase tracking-wider leading-relaxed">
                  Year of Greenery&apos;s Launch
                </p>
              </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
