import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";
import { getGlobalPartners } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Industry Partners | GIST",
  description: "A constellation of world-class organizations powering Bangladesh's green energy education sector.",
};

export default async function IndustryPartnersPage() {
  let partners = [];
  let hasError = false;

  try {
    partners = await getGlobalPartners();
  } catch (error) {
    console.error("Failed to fetch industry partners:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            GIST Industry Partner Ecosystem
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
            Global companies <br className="hidden sm:block" />
            <span className="text-brand-forest">powering the institute.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            A constellation of world-class organizations whose combined reach spans clean energy, electric mobility, advanced HVAC, workforce development and higher education — the most powerful institutional partnership network in Bangladesh&apos;s green energy education sector.
          </p>
        </div>

        {hasError || !partners?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center shadow-xs max-w-2xl mx-auto mt-8">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">Partner Network Unavailable</h3>
            <p className="text-brand-charcoal/75 mb-8 max-w-md mx-auto">
              We are having trouble loading our partner ecosystem right now. Please try again later.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal font-semibold hover:bg-brand-ivory transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {partners.map((partner, idx) => (
              <ScrollReveal key={partner.id} delay={(idx % 2) * 0.06} className="h-full">
                <div className="bg-brand-white border border-brand-sage rounded-xl p-8 sm:p-10 shadow-xs hover:border-brand-forest/40 transition-colors duration-200 flex flex-col h-full">
                  <div className="h-16 sm:h-20 w-auto mb-8 flex items-center justify-start">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-full max-w-[200px] object-contain object-left"
                      />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-brand-ivory border border-brand-sage flex items-center justify-center font-semibold text-brand-forest text-xl">
                      {partner.badge_code || partner.name.charAt(0)}
                    </div>
                  )}
                </div>

                <div className="mt-auto">
                  <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mb-3 leading-relaxed">
                    {partner.partner_type}
                  </p>
                  <h2 className="text-2xl font-semibold text-brand-charcoal mb-4">
                    {partner.name}
                  </h2>
                  <p className="text-sm text-brand-charcoal/75 leading-relaxed font-normal">
                    {partner.description}
                  </p>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
