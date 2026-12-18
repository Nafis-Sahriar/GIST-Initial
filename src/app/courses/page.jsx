import Link from "next/link";
import { FiClock, FiCalendar, FiArrowRight, FiAlertCircle, FiTag } from "react-icons/fi";
import { getCourses } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Available Courses | GIST",
  description: "Explore our professional training programs in renewable energy and EV technologies.",
};

export default async function CoursesPage() {
  let courses = [];
  let hasError = false;

  try {
    courses = await getCourses();
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
            Academic Programs
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight text-brand-charcoal mb-6">
            Available <span className="text-brand-forest">Courses.</span>
          </h1>
          <p className="text-brand-charcoal/75 max-w-2xl text-base sm:text-lg leading-relaxed">
            Discover our diverse range of professional training programs, comprehensive certifications, and specialized workshops designed to accelerate your career in the renewable energy sector.
          </p>
        </div>

        {hasError || !courses || courses.length === 0 ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-16 h-16 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-7 h-7 text-brand-forest" />
            </div>
            <h2 className="text-2xl font-semibold text-brand-charcoal mb-3">No Courses Currently Available</h2>
            <p className="text-brand-charcoal/75">Please check back later for upcoming admissions and programs.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {courses.map((course, idx) => (
              <ScrollReveal key={course.id} delay={(idx % 3) * 0.06} className="h-full">
                <div className="group flex flex-col h-full bg-brand-white rounded-xl overflow-hidden border border-brand-sage shadow-xs hover:border-brand-forest/40 transition-colors duration-200">
                  <div className="relative w-full aspect-video overflow-hidden bg-brand-ivory flex items-center justify-center border-b border-brand-sage">
                    {course.banner_image_url ? (
                      <img
                        src={course.banner_image_url}
                        alt={course.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-brand-ivory flex items-center justify-center">
                        <FiAlertCircle className="w-8 h-8 text-brand-charcoal/40" />
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7 flex flex-col grow">
                    <div className="flex justify-between items-start mb-4 gap-3">
                      {course.tier_name && (
                        <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mt-1">
                          {course.tier_name}
                        </p>
                      )}
                      {course.format && (
                        <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-brand-sage/45 border border-brand-sage shrink-0 text-brand-forest">
                          {course.format}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-brand-charcoal leading-snug mb-5 line-clamp-2">
                      {course.title}
                    </h3>

                    <div className="space-y-3 mb-8">
                      {course.duration && (
                        <div className="flex items-center gap-3 text-sm text-brand-charcoal/75">
                          <FiClock className="w-4 h-4 text-brand-forest shrink-0" />
                          <span>{course.duration}</span>
                        </div>
                      )}
                      {course.schedule && (
                        <div className="flex items-center gap-3 text-sm text-brand-charcoal/75">
                          <FiCalendar className="w-4 h-4 text-brand-forest shrink-0" />
                          <span>{course.schedule}</span>
                        </div>
                      )}
                      {course.price && (
                        <div className="flex items-center gap-3 text-sm text-brand-charcoal/75">
                          <FiTag className="w-4 h-4 text-brand-forest shrink-0" />
                          <span className="font-semibold text-brand-charcoal">
                            Course Fee : ৳ {Number(course.price).toLocaleString("en-IN")}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="mt-auto pt-6 border-t border-brand-sage">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-3 text-sm font-semibold text-brand-white transition-colors duration-200"
                      >
                        <span>Course Details</span>
                        <FiArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
