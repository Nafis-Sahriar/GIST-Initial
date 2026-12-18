import { FiCheck } from "react-icons/fi";
import { cleanArray } from "@/lib/utils/courseHelpers";

export default function CourseLearningOutcomes({ learningOutcomes = [] }) {
  const outcomes = cleanArray(learningOutcomes);
  if (outcomes.length === 0) return null;

  return (
    <section
      id="outcomes"
      className="scroll-mt-36 sm:scroll-mt-40 pt-10 border-t border-brand-sage"
    >
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
          Competencies &amp; Skills
        </span>
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        Course Learning Outcomes
      </h2>

      <ul className="mt-6 space-y-3">
        {outcomes.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            className="flex items-start gap-3 text-base text-brand-charcoal/85 leading-relaxed"
          >
            <FiCheck
              className="w-4 h-4 text-brand-forest mt-1.5 shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
