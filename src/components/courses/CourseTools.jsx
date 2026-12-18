import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseTools({ toolsAndTechnologies = [] }) {
  const groups = cleanArray(toolsAndTechnologies)
    .map((group) => ({
      category: cleanText(group?.category),
      items: cleanArray(group?.items),
    }))
    .filter((group) => group.items.length > 0);

  if (groups.length === 0) return null;

  return (
    <section
      id="tools"
      className="scroll-mt-40 pt-10 border-t border-brand-sage"
    >
      <div className="flex items-center gap-2.5">
        <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
        <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
          Tools &amp; Technologies
        </span>
      </div>

      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
        Tools &amp; Technologies Covered
      </h2>

      <div className="mt-6 space-y-6">
        {groups.map((group, idx) => (
          <div key={`${group.category || "group"}-${idx}`}>
            {group.category && (
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-brand-forest mb-2">
                {group.category}
              </h3>
            )}
            <ul className="space-y-2">
              {group.items.map((tool, itemIdx) => (
                <li
                  key={`${tool}-${itemIdx}`}
                  className="flex items-start gap-3"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-forest mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base text-brand-charcoal/85">{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
