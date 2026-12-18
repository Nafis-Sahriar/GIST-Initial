"use client";

import DailyCurriculum from "@/components/courses/DailyCurriculum";
import HourlyCurriculum from "@/components/courses/HourlyCurriculum";
import ModuleCurriculum from "@/components/courses/ModuleCurriculum";
import { cleanArray, cleanText } from "@/lib/utils/courseHelpers";

export default function CourseCurriculum({ curriculum, totalLearningHours }) {
  const units = cleanArray(curriculum?.units);
  if (units.length === 0) return null;

  const displayType = cleanText(curriculum?.displayType)?.toLowerCase() || "daily";

  const unitLabel =
    displayType === "hourly"
      ? units.length === 1
        ? "Session"
        : "Sessions"
      : displayType === "module"
        ? units.length === 1
          ? "Module"
          : "Modules"
        : units.length === 1
          ? "Daily Module"
          : "Daily Modules";

  const summaryBits = [
    `${units.length} ${unitLabel}`,
    totalLearningHours != null && !Number.isNaN(Number(totalLearningHours))
      ? `${totalLearningHours} Total Learning Hours`
      : null,
  ].filter(Boolean);

  return (
    <section
      id="curriculum"
      className="scroll-mt-40 pt-10 border-t border-brand-sage"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Syllabus Breakdown
            </span>
          </div>

          <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
            Course Curriculum
          </h2>
        </div>

        {summaryBits.length > 0 && (
          <p className="text-xs sm:text-sm font-medium text-brand-charcoal/70">
            {summaryBits.join(" · ")}
          </p>
        )}
      </div>

      {displayType === "hourly" ? (
        <HourlyCurriculum units={units} />
      ) : displayType === "module" ? (
        <ModuleCurriculum units={units} />
      ) : (
        <DailyCurriculum units={units} />
      )}
    </section>
  );
}
