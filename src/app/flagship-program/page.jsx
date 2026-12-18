import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getFlagshipCourses } from "@/lib/api/ServerFetch";
import { getCourseFilterCategories } from "@/lib/utils/courseHelpers";
import CourseGrid from "@/components/courses/CourseGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Flagship Programs | GIST",
  description:
    "Explore flagship professional training programs offered by Greenery Institute of Science & Technology.",
};

export default async function FlagshipProgramPage() {
  const flagshipCourses = await getFlagshipCourses();
  const flagshipCategories = getCourseFilterCategories(null, flagshipCourses);

  return (
    <div className="min-h-screen bg-brand-white text-brand-charcoal pt-28 sm:pt-32 pb-16 sm:pb-20">
      <h1 className="sr-only">Flagship Programs</h1>

      <div className="w-[92%] max-w-7xl mx-auto">
        {flagshipCourses.length > 0 ? (
          <ScrollReveal>
            <CourseGrid
              courses={flagshipCourses}
              categories={flagshipCategories}
            />
          </ScrollReveal>
        ) : (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 text-center max-w-2xl mx-auto">
            <h2 className="text-lg sm:text-xl font-semibold text-brand-charcoal">
              No Flagship Programs Currently Listed
            </h2>
            <p className="mt-2 text-sm text-brand-charcoal/75 leading-relaxed">
              Browse our complete academic catalogue to explore active training
              programmes and upcoming schedules.
            </p>
            <Link
              href="/courses"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors"
            >
              <span>Explore All Courses</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
