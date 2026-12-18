"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import {
  cleanText,
  formatCurrency,
  getEnrollmentStatusMeta,
} from "@/lib/utils/courseHelpers";

export default function CourseMobileStickyCTA({
  courseSlug,
  primaryBatch,
  enrollmentStatus,
}) {
  const fee = formatCurrency(primaryBatch?.pricing);
  const statusMeta = getEnrollmentStatusMeta(enrollmentStatus);
  const batchName = cleanText(primaryBatch?.name);

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-white border-t border-brand-sage px-4 py-3 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          {fee ? (
            <>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
                Programme Fee
              </p>
              <p className="text-base font-bold text-brand-charcoal truncate">
                {fee}
              </p>
            </>
          ) : (
            <>
              {statusMeta && (
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-forest truncate">
                  {statusMeta.label}
                </p>
              )}
              <p className="text-xs font-medium text-brand-charcoal/75 truncate">
                {batchName || "Admissions Inquiry"}
              </p>
            </>
          )}
        </div>

        <Link
          href={
            courseSlug
              ? `/enroll?course=${encodeURIComponent(courseSlug)}`
              : "/enroll"
          }
          className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors shrink-0"
        >
          <span>
            {enrollmentStatus === "open" ? "Enroll Now" : "Register Interest"}
          </span>
          <FiArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
