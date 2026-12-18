import { FiAward, FiCheck } from "react-icons/fi";
import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseAssessment({ assessment }) {
  if (!assessment) return null;

  const methods = cleanArray(assessment.methods);
  const criteria = cleanArray(assessment.completionCriteria);
  const finalProject = cleanText(assessment.finalProject);
  const isRequired = assessment.required === true;

  if (!isRequired && methods.length === 0 && criteria.length === 0 && !finalProject) {
    return null;
  }

  return (
    <section id="assessment" className="scroll-mt-40 pt-10 border-t border-brand-sage">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Evaluation &amp; Capstone
          </span>
        </div>

        {isRequired && (
          <span className="px-2.5 py-1 rounded-md bg-brand-sage text-brand-forest text-xs font-semibold">
            Assessment Required
          </span>
        )}
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        Assessment &amp; Final Project
      </h2>

      {finalProject && (
        <div className="mt-6 bg-brand-ivory border border-brand-sage border-l-4 border-l-brand-gold rounded-xl p-5 sm:p-6 flex items-start gap-3.5">
          <FiAward
            className="w-5 h-5 text-brand-forest mt-0.5 shrink-0"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest">
              Final Capstone Output
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-semibold text-brand-charcoal leading-relaxed">
              {finalProject}
            </p>
          </div>
        </div>
      )}

      {(methods.length > 0 || criteria.length > 0) && (
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {methods.length > 0 && (
            <div className="bg-brand-white border border-brand-sage rounded-xl p-5">
              <h3 className="text-sm font-semibold text-brand-charcoal">
                Evaluation Methods
              </h3>
              <ul className="mt-3 space-y-2">
                {methods.map((method, idx) => (
                  <li
                    key={`${method}-${idx}`}
                    className="flex items-start gap-2.5 text-sm text-brand-charcoal/80"
                  >
                    <FiCheck
                      className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {criteria.length > 0 && (
            <div className="bg-brand-white border border-brand-sage rounded-xl p-5">
              <h3 className="text-sm font-semibold text-brand-charcoal">
                Completion Criteria
              </h3>
              <ul className="mt-3 space-y-2">
                {criteria.map((criterion, idx) => (
                  <li
                    key={`${criterion}-${idx}`}
                    className="flex items-start gap-2.5 text-sm text-brand-charcoal/80"
                  >
                    <FiCheck
                      className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
