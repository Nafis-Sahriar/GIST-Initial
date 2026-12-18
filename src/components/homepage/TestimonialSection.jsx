import Link from "next/link";
import { getTestimonials } from "@/lib/api/ServerFetch";
import TestimonialsSlider from "./TestimonialsSlider";

export default async function TestimonialSection() {
  let testimonials = [];

  try {
    const allTestimonials = await getTestimonials();
    testimonials = allTestimonials.slice(0, 5);
  } catch (error) {
    console.error("Failed to fetch testimonials:", error);
  }

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-24 bg-brand-white border-b border-brand-sage overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column: Text & CTA */}
          <div className="flex flex-col items-start text-left">
            <h2 className="text-4xl md:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
              Voices of our <br />
              <span className="text-brand-forest">Graduates.</span>
            </h2>

            <p className="text-base text-brand-charcoal/75 leading-relaxed font-normal max-w-lg">
              Hear directly from the professionals who have accelerated their careers in the renewable energy and EV sectors through our rigorous training programs.
            </p>

            <Link
              href="/testimonials"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors duration-200 mt-10"
            >
              <span>View All Testimonials</span>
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

          {/* Right Column: Slider */}
          <div className="w-full">
            <TestimonialsSlider testimonials={testimonials} />
          </div>
        </div>
      </div>
    </section>
  );
}
