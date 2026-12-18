import Link from "next/link";
import { FiArrowRight, FiAlertCircle, FiUser } from "react-icons/fi";
import { getTrainers } from "@/lib/api/ServerFetch";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Trainers | Greenery Institute",
  description: "Meet our experienced faculty and industry experts in renewable energy.",
};

export default async function TrainersPage() {
  let trainers = [];
  let hasError = false;

  try {
    trainers = await getTrainers();
  } catch (error) {
    console.error("Failed to fetch trainers:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-brand-ivory selection:bg-brand-forest selection:text-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4 sm:mb-6">
            Your <span className="text-brand-forest">Trainers.</span>
          </h1>
          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            Learn directly from industry veterans, lead engineers, and experienced academics who bring real-world clean energy expertise into the classroom.
          </p>
        </div>

        {hasError || !trainers || trainers.length === 0 ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-10 sm:p-16 text-center max-w-2xl mx-auto shadow-xs">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">No Trainers Available</h3>
            <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md mx-auto">
              We are currently updating our faculty directory. Please check back shortly.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal font-semibold hover:bg-brand-ivory transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {trainers.map((trainer, idx) => (
              <ScrollReveal key={trainer.id} delay={(idx % 4) * 0.06} className="h-full">
                <div className="group flex flex-col h-full bg-brand-white rounded-xl border border-brand-sage shadow-xs hover:border-brand-forest/40 transition-colors duration-200 overflow-hidden">
                  <div className="w-full aspect-square relative overflow-hidden bg-brand-ivory shrink-0">
                    {trainer.image_url ? (
                      <img
                        src={trainer.image_url}
                        alt={trainer.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FiUser className="w-12 h-12 text-brand-charcoal/30" />
                    </div>
                  )}
                </div>

                <div className="p-6 flex flex-col grow">
                  <h3 className="text-xl font-semibold text-brand-charcoal mb-2 leading-snug group-hover:text-brand-forest transition-colors">
                    {trainer.name}
                  </h3>
                  <p className="text-sm text-brand-charcoal/75 leading-relaxed mb-6 line-clamp-2">
                    {trainer.designation}
                  </p>

                  <div className="mt-auto pt-5 border-t border-brand-sage">
                    <Link
                      href={`/trainers/${trainer.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand-sage bg-brand-white hover:bg-brand-ivory px-5 py-2.5 text-sm font-semibold text-brand-charcoal hover:text-brand-forest transition-colors duration-200"
                    >
                      <span>View Profile</span>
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
