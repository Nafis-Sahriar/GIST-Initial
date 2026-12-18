import Link from "next/link";
import { FiAlertCircle } from "react-icons/fi";
import { getTestimonials } from "@/lib/api/ServerFetch";
import { FaQuoteRight } from "react-icons/fa";
import ScrollReveal from "@/components/ui/ScrollReveal";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Testimonials | GIST",
  description: "Voices from the inaugural batch of Greenery Institute of Science & Technology.",
};

export default async function TestimonialsPage() {
  let testimonials = [];
  let hasError = false;

  try {
    testimonials = await getTestimonials();
  } catch (error) {
    console.error("Failed to fetch testimonials:", error);
    hasError = true;
  }

  return (
    <div className="min-h-screen pt-28 sm:pt-32 pb-20 sm:pb-24 bg-brand-ivory">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 sm:mb-16">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Testimonials
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4 sm:mb-6">
            Voices from <span className="text-brand-forest">the inaugural batch.</span>
          </h1>

          <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
            The most powerful measure of any training program is not its curriculum — it is the transformation it produces in real people.
          </p>
        </div>

        {hasError || !testimonials?.length ? (
          <div className="bg-brand-white border border-brand-sage rounded-2xl p-8 sm:p-14 text-center shadow-xs max-w-2xl mx-auto">
            <div className="w-14 h-14 mx-auto bg-brand-ivory rounded-xl border border-brand-sage flex items-center justify-center mb-6">
              <FiAlertCircle className="w-6 h-6 text-brand-forest" />
            </div>
            <h3 className="text-xl font-semibold text-brand-charcoal mb-3">Testimonials Unavailable</h3>
            <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md mx-auto">
              We are currently unable to load feedback from our inaugural batch. Please try again later.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal text-sm font-semibold hover:bg-brand-ivory transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
            {testimonials.map((item, idx) => (
              <ScrollReveal key={item.id} delay={(idx % 2) * 0.06} className="h-full">
                <div className="bg-brand-white border border-brand-sage border-t-2 border-t-brand-gold rounded-xl p-6 sm:p-8 lg:p-10 shadow-xs flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.avatar || "/greenery-logo.jpeg"}
                          alt={item.author_name || "Graduate"}
                          loading="lazy"
                          decoding="async"
                          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border border-brand-sage shrink-0"
                        />

                      <div>
                        <h3 className="text-base sm:text-lg font-semibold text-brand-charcoal leading-tight">
                          {item.author_name}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-brand-forest mt-1 leading-snug">
                          {item.author_role}
                        </p>
                      </div>
                    </div>

                    <div className="w-10 h-10 rounded-lg bg-brand-ivory border border-brand-sage text-brand-forest flex items-center justify-center shrink-0">
                      <FaQuoteRight className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="w-full h-px bg-brand-sage mb-6" />

                  <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed font-normal italic">
                    &ldquo;{item.quote}&rdquo;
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
