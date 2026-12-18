import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getBrandPartners } from "@/lib/api/ServerFetch";

export default async function PartnerBrandsMarquee() {
  const partners = await getBrandPartners();

  const validPartners = Array.isArray(partners)
    ? partners.filter((partner) => partner?.logo_url && partner?.name)
    : [];

  if (validPartners.length === 0) {
    return null;
  }

  // Repeat base array so each half-track spans wider than ultrawide viewports,
  // adapting automatically as more partners are appended to brandPartnersMock.json.
  const repeatCount = Math.max(1, Math.ceil(12 / validPartners.length));
  const trackItems = Array.from({ length: repeatCount }, () => validPartners).flat();

  return (
    <section className="w-full bg-brand-white py-16 sm:py-20 border-b border-brand-sage">
      <Link
        href="/partners"
        aria-label="View our industry collaboration and global partners"
        className="group block focus:outline-none"
      >
        <div className="w-[92%] max-w-7xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Industry Collaboration
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
              Our Global &amp; Industry Partners
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest group-hover:underline underline-offset-4">
            <span>View All Partners</span>
            <FiArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>

        <div className="marquee-wrapper relative overflow-hidden py-4">
          {/* Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-brand-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-brand-white to-transparent"
          />

          <div className="animate-brand-marquee">
            {/* Track A */}
            <div className="flex items-center shrink-0">
              {trackItems.map((partner, idx) => (
                <div
                  key={`a-${partner.id ?? partner.name}-${idx}`}
                  className="flex items-center justify-center h-16 sm:h-20 w-36 sm:w-44 px-5 py-3 bg-brand-white shrink-0 mx-3"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-9 sm:max-h-10 max-w-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>

            {/* Track B (Seamless Duplicate) */}
            <div className="flex items-center shrink-0" aria-hidden="true">
              {trackItems.map((partner, idx) => (
                <div
                  key={`b-${partner.id ?? partner.name}-${idx}`}
                  className="flex items-center justify-center h-16 sm:h-20 w-36 sm:w-44 px-5 py-3 bg-brand-white shrink-0 mx-3"
                >
                  <img
                    src={partner.logo_url}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="max-h-9 sm:max-h-10 max-w-full w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
