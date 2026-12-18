import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getCourseCatalog } from "@/lib/api/ServerFetch";
import {
  enrichCatalogCourses,
  getCourseFilterCategories,
} from "@/lib/utils/courseHelpers";
import CourseGrid from "@/components/courses/CourseGrid";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title:
    "Professional Courses & Training | Greenery Institute of Science & Technology",
  description:
    "Explore applied professional training programmes at Greenery Institute covering Artificial Intelligence, Enterprise ERP (Odoo), Renewable Energy, Industrial Automation, and Footwear Design.",
};

export default async function CoursesPage() {
  const catalog = await getCourseCatalog();
  const courses = enrichCatalogCourses(catalog, { includeDrafts: true });
  const categories = getCourseFilterCategories(catalog, courses);

  return (
    <div className="min-h-screen bg-brand-white text-brand-charcoal pt-28 sm:pt-32 pb-16 sm:pb-20">
      <h1 className="sr-only">Courses</h1>

      <div className="w-[92%] max-w-7xl mx-auto">
        {courses.length > 0 ? (
          <ScrollReveal>
            <CourseGrid courses={courses} categories={categories} />
          </ScrollReveal>
        ) : (
          <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
            <p className="text-lg font-semibold text-brand-charcoal">
              Course catalogue is currently being updated.
            </p>
            <p className="mt-2 text-sm text-brand-charcoal/75 leading-relaxed">
              Upcoming batches and training schedules will be published soon.
              Contact our admissions office for corporate or upcoming batch
              inquiries.
            </p>
            <Link
              href="/enroll"
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors"
            >
              <span>Contact Admissions</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
