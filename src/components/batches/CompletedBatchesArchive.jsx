"use client";

import { useState, useMemo } from "react";
import BatchCard from "@/components/batches/BatchCard";

const ALL_COURSES_LABEL = "All Courses";

export default function CompletedBatchesArchive({ batches }) {
  const [activeCourseType, setActiveCourseType] = useState(ALL_COURSES_LABEL);

  const courseTypes = useMemo(() => {
    if (!Array.isArray(batches)) return [];
    const unique = [];
    for (const batch of batches) {
      const value =
        typeof batch?.course_type === "string" ? batch.course_type.trim() : "";
      if (value && !unique.includes(value)) {
        unique.push(value);
      }
    }
    return unique;
  }, [batches]);

  const showFilterBar = courseTypes.length > 1;
  const filterTabs = [ALL_COURSES_LABEL, ...courseTypes];

  const filteredBatches = useMemo(() => {
    if (!Array.isArray(batches)) return [];
    if (activeCourseType === ALL_COURSES_LABEL) return batches;
    return batches.filter(
      (batch) =>
        typeof batch?.course_type === "string" &&
        batch.course_type.trim() === activeCourseType
    );
  }, [batches, activeCourseType]);

  return (
    <div>
      {showFilterBar && (
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter completed batches by course"
        >
          {filterTabs.map((tab) => {
            const isActive = activeCourseType === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCourseType(tab)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-colors duration-200 ${
                  isActive
                    ? "bg-brand-forest text-brand-white border-brand-forest"
                    : "bg-brand-white text-brand-charcoal border-brand-sage hover:bg-brand-ivory"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBatches.map((batch) => (
          <BatchCard key={batch.id || batch.slug} batch={batch} />
        ))}
      </div>
    </div>
  );
}
