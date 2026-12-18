import Link from "next/link";
import { FiArrowRight, FiBriefcase, FiDownload } from "react-icons/fi";
import InstructorProfileCard from "@/components/courses/InstructorProfileCard";
import CourseVideoCard from "@/components/courses/CourseVideoCard";
import {
  cleanText,
  formatCurrency,
  formatDate,
} from "@/lib/utils/courseHelpers";

export default function CourseInstructorSidebar({
  instructors = [],
  organizations = [],
  courseSlug = null,
  primaryBatch = null,
  curriculumUrl = null,
  videoEmbedUrl = null,
  courseTitle = null,
  className = "",
}) {
  const safeInstructors = Array.isArray(instructors)
    ? instructors.filter(Boolean)
    : [];
  const safeOrganizations = Array.isArray(organizations)
    ? organizations.filter(Boolean)
    : [];

  const hasInstructors = safeInstructors.length > 0;
  const hasOrganizations = safeOrganizations.length > 0;

  const fee = formatCurrency(primaryBatch?.pricing);
  const startDate = formatDate(primaryBatch?.schedule?.startsAt);
  const resolvedCurriculumUrl = cleanText(curriculumUrl);
  const safeSlug = cleanText(courseSlug);
  const batchName = cleanText(primaryBatch?.name);

  return (
    <aside
      aria-label="Programme faculty, partners, and admissions"
      className={`flex flex-col gap-6 lg:self-stretch ${className}`.trim()}
    >
      {hasInstructors && (
        <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="w-5 h-[2px] bg-brand-gold shrink-0" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Programme Faculty
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            {safeInstructors.map((instructor, idx) => (
              <InstructorProfileCard
                key={instructor?.id || instructor?.slug || idx}
                instructor={instructor}
              />
            ))}
          </div>
        </div>
      )}

      {hasOrganizations && (
        <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="w-5 h-[2px] bg-brand-gold shrink-0" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Delivered With
            </h2>
          </div>

          <ul className="mt-4 space-y-3">
            {safeOrganizations.map((org, idx) => {
              const name = cleanText(org?.name) || cleanText(org?.shortName);
              const shortName = cleanText(org?.shortName);
              const logoUrl = cleanText(org?.logo);
              if (!name) return null;

              return (
                <li
                  key={org?.id || `${name}-${idx}`}
                  className="flex items-center gap-3 bg-brand-white border border-brand-sage rounded-xl p-3.5"
                >
                  {logoUrl ? (
                    <img
                      src={logoUrl}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      className="w-10 h-10 rounded-lg object-contain border border-brand-sage p-1 bg-brand-white shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-brand-sage/60 text-brand-forest flex items-center justify-center shrink-0">
                      <FiBriefcase className="w-4 h-4" aria-hidden="true" />
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-brand-charcoal leading-snug">
                      {name}
                    </p>
                    {shortName && shortName !== name && (
                      <p className="text-xs text-brand-charcoal/65 mt-0.5">
                        {shortName}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Single Sticky Container: Admissions + Course Preview Video */}
      <div className="lg:sticky lg:top-36 space-y-6">
        <div className="bg-brand-white border border-brand-sage rounded-2xl p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest">
            Admissions
          </p>

          {(fee || startDate || batchName) && (
            <div className="mt-3 space-y-1.5 pb-4 border-b border-brand-sage">
              {batchName && (
                <p className="text-sm font-semibold text-brand-charcoal">
                  {batchName}
                </p>
              )}
              {startDate && (
                <p className="text-xs text-brand-charcoal/70">
                  Starts: {startDate}
                </p>
              )}
              {fee && (
                <p className="text-lg font-bold text-brand-forest pt-1">{fee}</p>
              )}
            </div>
          )}

          <Link
            href={
              safeSlug
                ? `/enroll?course=${encodeURIComponent(safeSlug)}`
                : "/enroll"
            }
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors"
          >
            <span>Enroll Now</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>

          {resolvedCurriculumUrl && (
            <a
              href={resolvedCurriculumUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-full inline-flex items-center justify-center gap-2 border border-brand-sage bg-brand-white hover:border-brand-forest hover:bg-brand-ivory text-brand-charcoal text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              <FiDownload className="w-4 h-4 text-brand-forest shrink-0" />
              <span>Curriculum</span>
            </a>
          )}
        </div>

        <CourseVideoCard embedUrl={videoEmbedUrl} title={courseTitle} />
      </div>
    </aside>
  );
}
