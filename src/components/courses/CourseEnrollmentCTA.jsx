import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { cleanText } from "@/lib/utils/courseHelpers";

export default function CourseEnrollmentCTA({ course }) {
  if (!course) return null;

  const title = cleanText(course?.basicInfo?.title) || "this programme";
  const isOpen = course?.enrollmentStatus === "open";
  const safeSlug = cleanText(course?.slug);

  return (
    <section className="w-full bg-brand-white py-14 sm:py-16 border-t border-brand-sage">
      <div className="w-[92%] max-w-7xl mx-auto">
        <div className="bg-brand-forest text-brand-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold">
                Admissions &amp; Corporate Inquiries
              </span>
            </div>

            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-white tracking-tight">
              Ready to join {title}?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-brand-white/80 leading-relaxed">
              Submit your seat reservation or connect with GIST admissions for
              syllabus guidance, group nominations, and upcoming batch dates.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href={
                safeSlug
                  ? `/enroll?course=${encodeURIComponent(safeSlug)}`
                  : "/enroll"
              }
              className="inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold rounded-lg bg-brand-white text-brand-forest hover:bg-brand-ivory transition-colors"
            >
              <span>{isOpen ? "Apply & Enroll Now" : "Register Interest"}</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-semibold rounded-lg border border-brand-white/40 text-brand-white hover:bg-brand-white/10 transition-colors"
            >
              <span>Browse All Courses</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
