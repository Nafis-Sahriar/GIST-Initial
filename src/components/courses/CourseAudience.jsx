import { FiUsers } from "react-icons/fi";
import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseAudience({ audience }) {
  if (!audience) return null;

  const description = cleanText(audience.description);
  const participants = cleanArray(audience.targetParticipants);

  if (!description && participants.length === 0) return null;

  return (
    <section id="audience" className="scroll-mt-40 pt-10 border-t border-brand-sage">
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
          Participant Profile
        </span>
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        Who Should Attend
      </h2>

      {description && (
        <p className="mt-3 text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
          {description}
        </p>
      )}

      {participants.length > 0 && (
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {participants.map((role, idx) => (
            <li
              key={`${role}-${idx}`}
              className="flex items-center gap-3 bg-brand-ivory border border-brand-sage rounded-xl px-4 py-3 text-sm font-medium text-brand-charcoal"
            >
              <FiUsers
                className="w-4 h-4 text-brand-forest shrink-0"
                aria-hidden="true"
              />
              <span>{role}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
