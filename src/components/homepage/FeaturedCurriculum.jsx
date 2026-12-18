import Link from "next/link";
import { getCurriculum } from "@/lib/api/ServerFetch";

export default async function FeaturedCurriculum() {
  let featuredModules = [];
  let hasError = false;

  try {
    featuredModules = await getCurriculum(true);
  } catch (error) {
    console.error("Featured Curriculum fetch failed:", error);
    hasError = true;
  }

  if (hasError || !featuredModules?.length) {
    return null;
  }

  return (
    <section className="py-16 sm:py-20 bg-brand-white">
      <div className="w-[92%] sm:w-[90%] max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
              Core Curriculum
            </p>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight">
              What you will <span className="text-brand-forest">master.</span>
            </h2>
          </div>

          <Link
            href="/curriculum"
            className="group inline-flex w-fit items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 sm:px-6 py-3 font-semibold text-brand-white transition-colors duration-200 text-sm"
          >
            <span>GIST Curriculum</span>
            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {featuredModules.map((module) => (
            <div
              key={module.id}
              className="bg-brand-ivory/50 hover:bg-brand-ivory border border-brand-sage rounded-xl p-6 shadow-xs transition-colors duration-200 flex flex-col h-full"
            >
              <div className="flex-1">
                <div className="flex items-start gap-3.5 mb-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-forest font-semibold text-base">
                    {module.chapter_number}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-brand-charcoal leading-tight mb-1">
                      {module.title}
                    </h3>

                    <p className="text-xs text-brand-charcoal/65 leading-relaxed">
                      {module.short_description}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-brand-sage my-4" />

                <ul className="space-y-2.5">
                  {module.bullet_points.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-forest" />
                      <span className="text-sm text-brand-charcoal/80 leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
