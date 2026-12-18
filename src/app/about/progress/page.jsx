import { getGSITProgress } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { FiCalendar, FiAlertCircle } from "react-icons/fi";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Our Progress | GIST",
  description: "Track the milestones and achievements of Greenery Institute.",
};

export default async function ProgressPage() {
  let progressData = [];
  let hasError = false;

  try {
    progressData = await getGSITProgress();

    if (progressData?.length) {
      progressData.sort((a, b) => {
        return new Date(b.updated_at) - new Date(a.updated_at);
      });
    }
  } catch (error) {
    console.error("Failed to fetch progress data:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-5xl mx-auto">
        <div className="mb-12 sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Events & Milestones
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4">
            Building the foundation for a{" "}
            <span className="text-brand-forest">greener future.</span>
          </h1>
          <p className="text-base text-brand-charcoal/75 max-w-2xl leading-relaxed">
            Follow our journey from inception to establishing Bangladesh&apos;s premier clean-energy technical institute.
          </p>
        </div>

        {hasError || !progressData?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-8 sm:p-14 text-center shadow-xs max-w-2xl mx-auto">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">Timeline Unavailable</h3>
            <p className="text-sm text-brand-charcoal/75">
              We are currently unable to load our progress timeline. Please try again later.
            </p>
          </div>
        ) : (
          <div className="space-y-8 sm:space-y-10">
            {progressData.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 3) * 0.06}>
                <div className="flex flex-col md:flex-row bg-brand-white border border-brand-sage rounded-xl overflow-hidden shadow-xs hover:border-brand-forest/40 transition-colors duration-200">
                  <div className="w-full md:w-2/5 lg:w-[45%] shrink-0 h-64 md:h-auto relative bg-brand-ivory border-b md:border-b-0 md:border-r border-brand-sage">
                    <img
                      src={item.image || "/greenery-logo.jpeg"}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>

                <div className="w-full md:w-3/5 lg:w-[55%] p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-brand-forest mb-3 sm:mb-4">
                    <FiCalendar className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-semibold uppercase tracking-[0.15em]">
                      {item.date_label}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-semibold text-brand-charcoal mb-3 sm:mb-4 leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed font-normal">
                    {item.description}
                  </p>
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
