import { getInfrastructure } from "@/lib/api/ServerFetch";
import InfrastructureGallery from "@/components/infrastructure/InfrastructureGallery";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Infrastructure | GIST",
  description:
    "Explore Greenery Institute of Science & Technology's campus facilities, hands-on solar PV and EV charging labs, and technical training spaces.",
};

export default async function InfrastructurePage() {
  const data = await getInfrastructure();

  const eyebrow =
    typeof data?.eyebrow === "string" && data.eyebrow.trim()
      ? data.eyebrow.trim()
      : null;
  const title =
    typeof data?.title === "string" && data.title.trim()
      ? data.title.trim()
      : null;
  const description =
    typeof data?.description === "string" && data.description.trim()
      ? data.description.trim()
      : null;

  const items = Array.isArray(data?.items)
    ? data.items.filter((item) => {
        if (!item || typeof item !== "object") return false;
        const hasImg =
          typeof item.imageUrl === "string" && item.imageUrl.trim().length > 0;
        const hasTitle =
          typeof item.title === "string" && item.title.trim().length > 0;
        const hasDesc =
          typeof item.description === "string" &&
          item.description.trim().length > 0;
        return hasImg || hasTitle || hasDesc;
      })
    : [];

  const hasHeader = Boolean(eyebrow || title || description);

  return (
    <div className="min-h-screen bg-brand-white text-brand-charcoal">
      {/* Editorial Page Header */}
      {hasHeader ? (
        <section className="w-full bg-brand-ivory border-b border-brand-sage pt-32 pb-12 sm:pb-14">
          <div className="w-[92%] max-w-7xl mx-auto">
            {eyebrow && (
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                  {eyebrow}
                </span>
              </div>
            )}

            {title && (
              <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-charcoal tracking-tight">
                {title}
              </h1>
            )}

            {description && (
              <p className="mt-4 text-base sm:text-lg text-brand-charcoal/75 max-w-3xl leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </section>
      ) : (
        <h1 className="sr-only">Infrastructure</h1>
      )}

      {/* 16:9 Infrastructure Gallery */}
      <section
        className={`w-full bg-brand-white ${
          hasHeader ? "py-14 sm:py-16" : "pt-32 pb-16 sm:pb-20"
        }`}
      >
        <div className="w-[92%] max-w-7xl mx-auto">
          <ScrollReveal>
            {items.length === 0 ? (
              <div className="border border-brand-sage rounded-2xl p-10 text-center">
                <p className="text-base sm:text-lg font-semibold text-brand-charcoal">
                  Infrastructure details are currently being updated.
                </p>
                <p className="mt-2 text-sm text-brand-charcoal/70 max-w-md mx-auto">
                  Please check back soon for updated campus and laboratory
                  information.
                </p>
              </div>
            ) : (
              <InfrastructureGallery items={items} />
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
