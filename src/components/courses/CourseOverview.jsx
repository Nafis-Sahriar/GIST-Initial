import { FiCheck } from "react-icons/fi";
import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseOverview({ course }) {
  if (!course) return null;

  const basicInfo = course.basicInfo || {};
  const details = course.courseDetails || {};

  const description = cleanText(basicInfo.description);
  const fullDescription = cleanText(basicInfo.fullDescription);
  const formatDesc = cleanText(details.trainingFormat?.description);
  const prerequisites = cleanArray(details.prerequisites);
  const tags = cleanArray(basicInfo.tags);

  const hasContent =
    description ||
    fullDescription ||
    formatDesc ||
    prerequisites.length > 0 ||
    tags.length > 0;

  if (!hasContent) return null;

  return (
    <section id="overview" className="scroll-mt-40">
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
          Programme Overview
        </span>
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        About This Programme
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-brand-charcoal/85 leading-relaxed">
          {description}
        </p>
      )}

      {fullDescription && fullDescription !== description && (
        <p className="mt-4 text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
          {fullDescription}
        </p>
      )}

      {formatDesc && (
        <div className="mt-6 bg-brand-ivory border border-brand-sage border-l-4 border-l-brand-gold rounded-xl p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest">
            Delivery Structure
          </p>
          <p className="mt-1.5 text-sm sm:text-base font-semibold text-brand-charcoal">
            {formatDesc}
          </p>
        </div>
      )}

      {prerequisites.length > 0 && (
        <div className="mt-7 bg-brand-white border border-brand-sage rounded-xl p-5 sm:p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-charcoal">
            Prerequisites &amp; Readiness
          </h3>
          <ul className="mt-3 space-y-2.5">
            {prerequisites.map((req, idx) => (
              <li
                key={`${req}-${idx}`}
                className="flex items-start gap-2.5 text-sm text-brand-charcoal/80 leading-relaxed"
              >
                <FiCheck
                  className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {tags.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-lg bg-brand-ivory border border-brand-sage text-xs font-medium text-brand-charcoal/80"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
