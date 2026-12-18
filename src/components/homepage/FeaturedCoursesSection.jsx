import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getCourses } from "@/lib/api/ServerFetch";
import FeaturedCoursesSlider from "@/components/homepage/FeaturedCoursesSlider";

export default async function FeaturedCoursesSection() {
  let courses = [];

  try {
    courses = await getCourses();
  } catch (error) {
    console.error("Failed to fetch featured courses:", error);
    return null;
  }

  if (!Array.isArray(courses) || courses.length === 0) {
    return null;
  }

  const featured = courses.filter((course) => course?.basicInfo?.featured === true);
  const displayCourses = featured.length > 0 ? featured : courses;

  return (
    <section className="w-full bg-brand-white py-16 sm:py-20 border-b border-brand-sage">
      <div className="w-[92%] max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Featured Programs
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-brand-charcoal leading-tight tracking-tight">
              Featured <span className="text-brand-forest">Courses.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
              Hands-on certifications and specialized technical programs built
              with global clean-energy industry leaders.
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline underline-offset-4 shrink-0"
          >
            <span>View All Courses</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <FeaturedCoursesSlider courses={displayCourses} />
      </div>
    </section>
  );
}
