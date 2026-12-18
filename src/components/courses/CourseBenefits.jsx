import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseBenefits({ benefits = [] }) {
  const validBenefits = cleanArray(benefits).filter(
    (b) => cleanText(b?.title) || cleanText(b?.description)
  );

  if (validBenefits.length === 0) return null;

  return (
    <section id="benefits" className="scroll-mt-40 pt-10 border-t border-brand-sage">
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
          Career Value
        </span>
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        Programme Benefits
      </h2>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {validBenefits.map((benefit, idx) => {
          const title = cleanText(benefit.title);
          const description = cleanText(benefit.description);
          return (
            <div
              key={`${title || "benefit"}-${idx}`}
              className="bg-brand-white border border-brand-sage border-t-2 border-t-brand-gold rounded-xl p-5"
            >
              {title && (
                <h3 className="text-base font-semibold text-brand-charcoal">
                  {title}
                </h3>
              )}
              {description && (
                <p className="mt-2 text-sm text-brand-charcoal/75 leading-relaxed">
                  {description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
