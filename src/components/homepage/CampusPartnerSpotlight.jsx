import Link from "next/link";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import { getCampusPartner } from "@/lib/api/ServerFetch";

export default async function CampusPartnerSpotlight() {
  const partner = await getCampusPartner();

  if (!partner || !partner.name) {
    return null;
  }

  const validHighlights = Array.isArray(partner.highlights)
    ? partner.highlights.filter(
        (item) => typeof item === "string" && item.trim().length > 0
      )
    : [];

  return (
    <section className="w-full bg-brand-white border-b border-brand-sage">
      {/* Full-Width, Full-Screen Campus Architectural Showcase */}
      <div className="relative w-full min-h-[100svh] flex items-end overflow-hidden bg-brand-charcoal">
        {partner.image_url && (
          <img
            src={partner.image_url}
            alt={partner.image_alt || partner.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        {/* Localized Bottom-Left Directional Scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-black/75 via-black/25 to-transparent"
        />

        {/* Bottom-Left Editorial Overlay */}
        <div className="relative z-10 w-[92%] max-w-7xl mx-auto pt-28 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-2xl">
            {partner.eyebrow && (
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/90">
                  {partner.eyebrow}
                </p>
              </div>
            )}

            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-white tracking-tight leading-[1.12]">
              {partner.name}
            </h2>

            {partner.tagline && (
              <p className="mt-3 text-sm sm:text-base font-medium text-brand-white/95 leading-snug">
                {partner.tagline}
              </p>
            )}

            {partner.description && (
              <p className="mt-2.5 text-sm sm:text-base text-brand-white/85 leading-relaxed">
                {partner.description}
              </p>
            )}

            {partner.cta_label && partner.cta_href && (
              <Link
                href={partner.cta_href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-white hover:underline underline-offset-4 transition-colors"
              >
                <span>{partner.cta_label}</span>
                <FiArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Flush 3-Column Hairline-Divided Institutional Summary Bar */}
      {validHighlights.length > 0 && (
        <div className="w-full bg-brand-white border-t border-brand-sage">
          <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-brand-sage">
            {validHighlights.map((highlight, idx) => {
              const separatorIdx = highlight.indexOf(" — ");
              const hasTitle = separatorIdx !== -1;
              const title = hasTitle ? highlight.slice(0, separatorIdx) : null;
              const body = hasTitle
                ? highlight.slice(separatorIdx + 3)
                : highlight;

              return (
                <div
                  key={idx}
                  className="py-6 sm:py-8 md:px-6 md:first:pl-0 md:last:pr-0 flex items-start gap-3"
                >
                  <div className="mt-0.5 w-6 h-6 rounded-md bg-brand-sage/50 text-brand-forest flex items-center justify-center shrink-0">
                    <FiCheck className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                  <div className="min-w-0">
                    {title && (
                      <h3 className="text-sm font-semibold text-brand-charcoal mb-1 leading-snug">
                        {title}
                      </h3>
                    )}
                    <p className="text-xs sm:text-sm text-brand-charcoal/75 leading-relaxed">
                      {body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
