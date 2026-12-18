import Link from "next/link";
import { FiArrowLeft, FiArrowRight, FiCalendar, FiDownload } from "react-icons/fi";
import {
  cleanText,
  formatDate,
  formatTrainingMode,
  getCurriculumUrl,
  getEnrollmentStatusMeta,
} from "@/lib/utils/courseHelpers";

export default function CourseHero({ course }) {
  if (!course) return null;

  const basicInfo = course?.basicInfo || {};
  const details = course?.courseDetails || {};
  const media = course?.media || {};
  const primaryBatch = course?.primaryBatch || null;
  const safeSlug = cleanText(course?.slug);

  const title = cleanText(basicInfo?.title);
  const subtitle = cleanText(basicInfo?.subtitle);
  const categoryName = cleanText(course?.category?.name);
  const bannerUrl = cleanText(media?.banner) || cleanText(media?.thumbnail);
  const curriculumUrl = getCurriculumUrl(course);

  const statusMeta = getEnrollmentStatusMeta(course?.enrollmentStatus);
  const durationLabel = cleanText(details?.duration?.display);
  const modeLabel = formatTrainingMode(details?.trainingFormat?.type);
  const startDate = formatDate(primaryBatch?.schedule?.startsAt);

  const summaryBits = [
    durationLabel,
    modeLabel ? `${modeLabel} Delivery` : null,
    startDate ? `Next Batch: ${startDate}` : null,
  ].filter(Boolean);

  return (
    <section className="relative w-full bg-brand-forest text-brand-white overflow-hidden pt-32 sm:pt-36 pb-14 sm:pb-16">
      {bannerUrl ? (
        <>
          <img
            src={bannerUrl}
            alt={title || "Course banner"}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover z-0"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/25 z-0 pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/25 z-0 pointer-events-none"
            aria-hidden="true"
          />
        </>
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-b from-brand-forest-dark/40 via-transparent to-brand-forest-dark/60 z-0 pointer-events-none"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 w-[92%] max-w-7xl mx-auto">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-brand-white/80 mb-6">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 hover:text-brand-white transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            <span>All Courses</span>
          </Link>
          {categoryName && (
            <>
              <span className="text-brand-white/40" aria-hidden="true">
                /
              </span>
              <span className="text-brand-white/90">{categoryName}</span>
            </>
          )}
        </div>

        {/* Kicker & Enrollment Status */}
        {(categoryName || statusMeta) && (
          <div className="flex flex-wrap items-center gap-3">
            {categoryName && (
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                  {categoryName}
                </span>
              </div>
            )}

            {statusMeta && (
              <span
                className={`px-3 py-1 rounded-md text-xs font-semibold tracking-wide ${statusMeta.heroBadgeClass}`}
              >
                {statusMeta.label}
              </span>
            )}
          </div>
        )}

        {/* Title & Subtitle */}
        {title && (
          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-white leading-[1.1] tracking-tight max-w-4xl">
            {title}
          </h1>
        )}

        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-brand-white/85 leading-relaxed max-w-3xl">
            {subtitle}
          </p>
        )}

        {/* Concise Key Line */}
        {summaryBits.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-y-1 text-xs sm:text-sm font-medium text-brand-white/80">
            {summaryBits.map((bit, idx) => (
              <span key={`${bit}-${idx}`} className="inline-flex items-center">
                {idx > 0 && (
                  <span className="mx-2.5 text-brand-white/40" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{bit}</span>
              </span>
            ))}
          </div>
        )}

        {/* Primary Hero CTAs */}
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Link
            href={
              safeSlug
                ? `/enroll?course=${encodeURIComponent(safeSlug)}`
                : "/enroll"
            }
            className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold rounded-lg bg-brand-white text-brand-forest hover:bg-brand-ivory transition-colors"
          >
            <span>
              {course?.enrollmentStatus === "open"
                ? "Enroll in This Programme"
                : "Register Interest"}
            </span>
            <FiArrowRight className="w-4 h-4" />
          </Link>

          {curriculumUrl && (
            <a
              href={curriculumUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-brand-white/60 bg-black/20 hover:bg-brand-white hover:text-brand-charcoal text-brand-white text-sm sm:text-base font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              <FiDownload className="w-4 h-4 shrink-0" />
              <span>Curriculum</span>
            </a>
          )}

          <a
            href="#batches"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold rounded-lg border border-brand-white/45 text-brand-white hover:bg-brand-white/10 transition-colors"
          >
            <FiCalendar className="w-4 h-4" />
            <span>Batch &amp; Fee Details</span>
          </a>
        </div>
      </div>
    </section>
  );
}
