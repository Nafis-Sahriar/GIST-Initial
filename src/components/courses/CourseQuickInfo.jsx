import {
  cleanArray,
  cleanText,
  formatCourseLevel,
  formatCurrency,
  formatDate,
  formatTrainingMode,
} from "@/lib/utils/courseHelpers";

export default function CourseQuickInfo({ course }) {
  if (!course) return null;

  const basicInfo = course.basicInfo || {};
  const details = course.courseDetails || {};
  const primaryBatch = course.primaryBatch || null;

  const languages = cleanArray(details.language).join(", ") || null;
  const totalHours =
    details.totalLearningHours != null &&
    !Number.isNaN(Number(details.totalLearningHours))
      ? `${details.totalLearningHours} Hours`
      : null;

  const startDate = formatDate(primaryBatch?.schedule?.startsAt);
  const fee = formatCurrency(primaryBatch?.pricing);

  const items = [
    { label: "Duration", value: cleanText(details.duration?.display) },
    { label: "Total Hours", value: totalHours },
    { label: "Session Length", value: cleanText(details.classDuration?.display) },
    { label: "Format", value: formatTrainingMode(details.trainingFormat?.type) },
    { label: "Skill Level", value: formatCourseLevel(basicInfo.level) },
    { label: "Language", value: languages },
    { label: "Next Batch", value: startDate || cleanText(primaryBatch?.name) },
    { label: "Programme Fee", value: fee },
  ].filter((item) => Boolean(item.value));

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Programme quick facts"
      className="w-full bg-brand-ivory border-b border-brand-sage"
    >
      <div className="w-[92%] max-w-7xl mx-auto py-6">
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item) => (
            <div
              key={item.label}
              className="border-l-2 border-brand-gold pl-3.5 py-0.5"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm sm:text-base font-semibold text-brand-charcoal">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
