import { notFound } from "next/navigation";
import {
  FiDownload,
  FiUser,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiLayers,
  FiCheckCircle,
  FiPlayCircle,
  FiTag,
  FiAward,
  FiTarget,
} from "react-icons/fi";
import { getCourses } from "@/lib/api/ServerFetch";
import AdmissionCountdown from "@/components/homepage/AdmissionCountDown";
import ScrollReveal from "@/components/ui/ScrollReveal";

const getYoutubeEmbedUrl = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11
    ? `https://www.youtube.com/embed/${match[2]}`
    : null;
};

export default async function CourseDetailsPage({ params }) {
  const { slug } = await params;

  const courses = await getCourses();
  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const targetDateStr = course.deadline_date ? `${course.deadline_date}T23:59:59` : null;
  const embedUrl = getYoutubeEmbedUrl(course.video_url);

  return (
    <div className="min-h-screen w-full bg-brand-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 border-b border-white/10 overflow-hidden bg-brand-charcoal">
        <div className="absolute inset-0 z-0">
          {course.banner_image_url && (
            <img
              src={course.banner_image_url}
              alt={course.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-brand-charcoal/85"></div>
        </div>

        <div className="relative z-10 w-[90%] max-w-7xl mx-auto">
          <div className="max-w-4xl">
            {course.tier && (
              <p className="mb-4 text-xs font-semibold text-brand-white/85 uppercase tracking-[0.15em]">
                {course.tier}
              </p>
            )}

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-white leading-tight tracking-tight mb-6">
              {course.title}
            </h1>

            {course.description && (
              <p className="text-base sm:text-lg text-brand-white/80 leading-relaxed font-normal mb-8 max-w-3xl">
                {course.description}
              </p>
            )}

            <div className="flex flex-col gap-5">
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                {course.video_url && (
                  <a
                    href={course.video_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors w-full sm:w-auto justify-center"
                  >
                    <FiPlayCircle className="w-4 h-4" />
                    <span>Watch Course Video</span>
                  </a>
                )}

                {course.curriculum_url && (
                  <a
                    href={course.curriculum_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-transparent border border-brand-white/30 px-6 py-3 text-sm font-semibold text-brand-white transition-colors hover:bg-brand-white/10 w-full sm:w-auto justify-center"
                  >
                    <FiDownload className="w-4 h-4" />
                    <span>Download Curriculum</span>
                  </a>
                )}
              </div>
            </div>

            {course.is_admission_going_on && targetDateStr && (
              <div className="mt-10 w-full max-w-2xl">
                <AdmissionCountdown targetDateStr={targetDateStr} batchNumber="Next" />
              </div>
            )}

            {course.price && (
              <div
                className={`w-full max-w-2xl flex items-center gap-3 text-brand-white ${
                  course.is_admission_going_on && targetDateStr ? "mt-6" : "mt-10"
                }`}
              >
                <FiTag className="w-5 h-5 text-brand-white shrink-0" />
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-sm font-medium text-brand-white/80 uppercase tracking-wider">
                    Course Fee:
                  </span>
                  <span className="text-lg md:text-2xl font-semibold tracking-tight">
                    ৳ {Number(course.price).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="w-[90%] max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="mb-16 bg-brand-white border border-brand-sage rounded-xl p-6 shadow-xs">
            <div className="grid grid-cols-2 gap-6 md:flex md:gap-0 md:divide-x md:divide-brand-sage w-full">
              {course.schedule && (
                <div className="flex-1 flex items-start md:items-center gap-3 overflow-hidden md:px-6 first:md:pl-0 last:md:pr-0">
                  <FiCalendar className="w-5 h-5 text-brand-forest shrink-0 mt-0.5 md:mt-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-brand-charcoal/60 font-semibold uppercase tracking-wider truncate">
                      Schedule
                    </p>
                    <p className="text-sm font-semibold text-brand-charcoal truncate">
                      {course.schedule}
                    </p>
                  </div>
                </div>
              )}

              {course.timing && (
                <div className="flex-1 flex items-start md:items-center gap-3 overflow-hidden md:px-6 first:md:pl-0 last:md:pr-0">
                  <FiClock className="w-5 h-5 text-brand-forest shrink-0 mt-0.5 md:mt-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-brand-charcoal/60 font-semibold uppercase tracking-wider truncate">
                      Timing
                    </p>
                    <p className="text-sm font-semibold text-brand-charcoal truncate">
                      {course.timing}
                    </p>
                  </div>
                </div>
              )}

              {course.format && (
                <div className="flex-1 flex items-start md:items-center gap-3 overflow-hidden md:px-6 first:md:pl-0 last:md:pr-0">
                  <FiMapPin className="w-5 h-5 text-brand-forest shrink-0 mt-0.5 md:mt-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-brand-charcoal/60 font-semibold uppercase tracking-wider truncate">
                      Format
                    </p>
                    <p className="text-sm font-semibold text-brand-charcoal truncate">
                      {course.format}
                    </p>
                  </div>
                </div>
              )}

              {course.level_or_status && (
                <div className="flex-1 flex items-start md:items-center gap-3 overflow-hidden md:px-6 first:md:pl-0 last:md:pr-0">
                  <FiLayers className="w-5 h-5 text-brand-forest shrink-0 mt-0.5 md:mt-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-brand-charcoal/60 font-semibold uppercase tracking-wider truncate">
                      Level
                    </p>
                    <div className="text-sm font-semibold text-brand-charcoal capitalize">
                      {course.level_or_status.split("/").map((level, idx) => (
                        <span key={idx} className="block">
                          {level.trim().toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          </ScrollReveal>

          {embedUrl && (
            <ScrollReveal>
              <div className="mb-16 w-full rounded-xl overflow-hidden border border-brand-sage aspect-video bg-brand-ivory shadow-xs">
                <iframe
                  className="w-full h-full"
                  src={embedUrl}
                  title={`${course.title} Video`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </ScrollReveal>
          )}

          {course.outcomes && course.outcomes.length > 0 && (
            <ScrollReveal>
              <div className="mb-16">
                <h2 className="text-2xl font-semibold text-brand-charcoal mb-6 pb-4 border-b border-brand-sage">
                  What You Will Learn
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {course.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-2">
                      <FiCheckCircle className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                      <p className="text-brand-charcoal/80 text-sm leading-relaxed">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          )}

          {(course.assessment || course.completion) && (
            <ScrollReveal>
              <div className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-8">
                {course.assessment && (
                  <div className="bg-brand-ivory rounded-xl p-6 border border-brand-sage shadow-xs">
                    <div className="flex items-center gap-3 mb-3">
                      <FiTarget className="w-5 h-5 text-brand-forest" />
                      <h3 className="text-lg font-semibold text-brand-charcoal">Assessment</h3>
                    </div>
                    <p className="text-brand-charcoal/80 text-sm leading-relaxed">{course.assessment}</p>
                  </div>
                )}

                {course.completion && (
                  <div className="bg-brand-ivory rounded-xl p-6 border border-brand-sage shadow-xs">
                    <div className="flex items-center gap-3 mb-3">
                      <FiAward className="w-5 h-5 text-brand-forest" />
                      <h3 className="text-lg font-semibold text-brand-charcoal">
                        Certification & Completion
                      </h3>
                    </div>
                    <p className="text-brand-charcoal/80 text-sm leading-relaxed">{course.completion}</p>
                  </div>
                )}
              </div>
            </ScrollReveal>
          )}

          {course.curriculum && course.curriculum.length > 0 && (
            <ScrollReveal>
              <div className="mb-16">
              <h2 className="text-2xl font-semibold text-brand-charcoal mb-8 pb-4 border-b border-brand-sage">
                Course Curriculum Outline
              </h2>

              <div className="flex flex-col gap-4">
                {course.curriculum.map((session, index) => (
                  <div
                    key={index}
                    className="flex flex-col md:flex-row gap-4 md:gap-8 p-6 bg-brand-white border border-brand-sage rounded-xl shadow-xs"
                  >
                    <div className="shrink-0 md:w-32 lg:w-40">
                      <span className="inline-block px-3 py-1 bg-brand-sage/45 text-brand-forest text-xs font-semibold uppercase tracking-wider rounded-md border border-brand-sage mb-2">
                        Day {session.day}
                      </span>
                      {session.day_name && (
                        <p className="text-xs font-semibold text-brand-charcoal/60 uppercase tracking-wide px-1">
                          {session.day_name}
                        </p>
                      )}
                    </div>

                    <div className="grow">
                      <h3 className="text-lg font-semibold text-brand-charcoal mb-2 leading-snug">
                        {session.title}
                      </h3>
                      <p className="text-sm text-brand-charcoal/75 leading-relaxed font-normal mb-4">
                        {session.description}
                      </p>

                      {session.instructor && (
                        <div className="flex items-start gap-3 mt-6 pt-4 border-t border-brand-sage">
                          <FiUser className="w-4 h-4 text-brand-charcoal/50 shrink-0 mt-0.5" />
                          <div className="flex flex-col">
                            {session.instructor.name && (
                              <span className="text-sm font-semibold text-brand-charcoal">
                                {session.instructor.name}
                              </span>
                            )}
                            {session.instructor.designation && (
                              <span className="text-xs text-brand-charcoal/60 mt-1">
                                {session.instructor.designation}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
}
