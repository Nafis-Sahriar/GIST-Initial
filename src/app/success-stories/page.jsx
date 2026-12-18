import Link from "next/link";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { getSuccessStories } from "@/lib/api/ServerFetch";
import SuccessStoriesArchive from "@/components/success-stories/SuccessStoriesArchive";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Success Stories | GIST",
  description:
    "Job placements, career transitions, and real-world achievements from Greenery Institute of Science & Technology graduates.",
};

export default async function SuccessStoriesPage() {
  let stories = [];

  try {
    stories = await getSuccessStories();
  } catch (error) {
    console.error("Failed to fetch success stories:", error);
  }

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Editorial Page Header */}
      <section className="bg-brand-ivory pt-32 pb-12 border-b border-brand-sage">
        <div className="w-[90%] max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
              GRADUATE OUTCOMES
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4">
              Success Stories
            </h1>
            <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
              From job placements at leading solar & EV companies to independent clean-energy ventures.
            </p>
          </div>
        </div>
      </section>

      {/* Archive Section */}
      <section className="py-16 bg-brand-white">
        <div className="w-[90%] max-w-7xl mx-auto">
          <ScrollReveal>
            {!stories || stories.length === 0 ? (
              <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 mx-auto bg-brand-white rounded-xl border border-brand-sage flex items-center justify-center mb-6">
                  <FiAlertCircle className="w-6 h-6 text-brand-forest" />
                </div>
                <h2 className="text-xl font-semibold text-brand-charcoal mb-3">
                  Success Stories Coming Soon
                </h2>
                <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md mx-auto">
                  We are currently compiling graduate placement highlights and project stories. Explore our training programs in the meantime.
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors duration-200"
                >
                  <span>Explore Courses</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <SuccessStoriesArchive stories={stories} />
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
