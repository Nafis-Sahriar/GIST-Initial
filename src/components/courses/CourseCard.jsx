import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import {
  cleanText,
  formatCourseLevel,
  formatCurrency,
  formatDate,
  formatTrainingMode,
  getEnrollmentStatusMeta,
} from "@/lib/utils/courseHelpers";

export default function CourseCard({ course }) {
  if (!course || !course.slug) return null;

  const basicInfo = course?.basicInfo || {};
  const details = course?.courseDetails || {};
  const media = course?.media || {};
  const primaryBatch = course?.primaryBatch || null;
  const safeSlug = cleanText(course?.slug);

  if (!safeSlug) return null;

  const title = cleanText(basicInfo?.title);
  const description =
    cleanText(basicInfo.description) || cleanText(basicInfo.subtitle);
  const categoryName = cleanText(course.category?.name);
  const thumbnailUrl = cleanText(media.thumbnail) || cleanText(media.banner);

  const levelLabel = formatCourseLevel(basicInfo.level);
  const durationLabel = cleanText(details.duration?.display);
  const totalHoursLabel =
    details.totalLearningHours != null &&
    !Number.isNaN(Number(details.totalLearningHours))
      ? `${details.totalLearningHours} Hours`
      : null;
  const formatLabel = formatTrainingMode(details.trainingFormat?.type);
  const formatDesc = cleanText(details.trainingFormat?.description);

  const statusMeta = getEnrollmentStatusMeta(course.enrollmentStatus);
  const feeLabel = formatCurrency(primaryBatch?.pricing);
  const startDateLabel = formatDate(primaryBatch?.schedule?.startsAt);
  const fallbackBatchLabel = cleanText(primaryBatch?.name);

  const metaItems = [
    levelLabel,
    durationLabel,
    totalHoursLabel,
    formatLabel,
  ].filter(Boolean);

  return (
    <article className="group flex flex-col h-full bg-brand-white rounded-xl overflow-hidden border border-brand-sage shadow-xs hover:border-brand-forest/50 transition-colors duration-200">
      {/* Top Visual Zone (16:9) */}
      <Link
        href={`/courses/${course.slug}`}
        className="relative block aspect-video w-full overflow-hidden bg-brand-forest shrink-0"
      >
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt={title || "Course preview"}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-brand-forest">
            <div className="flex items-center gap-2.5 pr-28">
              <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold truncate">
                {categoryName || "GIST Programme"}
              </span>
            </div>

            <div>
              {formatDesc ? (
                <p className="text-sm sm:text-base font-medium text-brand-white/90 leading-snug line-clamp-2">
                  {formatDesc}
                </p>
              ) : cleanText(basicInfo.subtitle) ? (
                <p className="text-sm sm:text-base font-medium text-brand-white/90 leading-snug line-clamp-2">
                  {cleanText(basicInfo.subtitle)}
                </p>
              ) : null}
            </div>
          </div>
        )}

        {statusMeta && (
          <span
            className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide ${statusMeta.cardBadgeClass}`}
          >
            {statusMeta.label}
          </span>
        )}
      </Link>

      {/* Body Zone */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        {categoryName && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-forest mb-1.5">
            {categoryName}
          </p>
        )}

        {title && (
          <Link href={`/courses/${safeSlug}`} className="block">
            <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal leading-snug tracking-tight group-hover:text-brand-forest transition-colors line-clamp-2">
              {title}
            </h3>
          </Link>
        )}

        {description && (
          <p className="mt-2.5 text-sm text-brand-charcoal/75 leading-relaxed line-clamp-3">
            {description}
          </p>
        )}

        {metaItems.length > 0 && (
          <div className="mt-4 mb-5 flex flex-wrap items-center gap-y-1 text-xs font-medium text-brand-charcoal/70">
            {metaItems.map((item, idx) => (
              <span key={`${item}-${idx}`} className="inline-flex items-center">
                {idx > 0 && (
                  <span
                    className="mx-2 text-brand-charcoal/35"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                )}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}

        {/* Footer Zone */}
        <div className="mt-auto pt-4 border-t border-brand-sage flex items-center justify-between gap-3">
          <div className="min-w-0">
            {feeLabel || startDateLabel ? (
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                {feeLabel && (
                  <span className="text-sm font-bold text-brand-charcoal">
                    {feeLabel}
                  </span>
                )}
                {startDateLabel && (
                  <span className="text-xs text-brand-charcoal/65">
                    Starts {startDateLabel}
                  </span>
                )}
              </div>
            ) : fallbackBatchLabel ? (
              <span className="text-xs font-medium text-brand-charcoal/65">
                {fallbackBatchLabel}
              </span>
            ) : null}
          </div>

          <Link
            href={`/courses/${safeSlug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline underline-offset-4 shrink-0 ml-auto"
          >
            <span>View Course Details</span>
            <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
