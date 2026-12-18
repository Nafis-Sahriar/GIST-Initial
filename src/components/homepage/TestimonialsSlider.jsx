"use client";

import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaQuoteLeft } from "react-icons/fa";

export default function TestimonialsSlider({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!testimonials || testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials]);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  if (!testimonials || testimonials.length === 0) return null;

  return (
    <div className="relative w-full">
      <style>{`
        @keyframes fillProgress {
          0% { width: 0%; }
          100% { width: 100%; }
        }
        .animate-slider-progress {
          animation: fillProgress 5s linear forwards;
        }
      `}</style>

      <div className="grid w-full">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`col-start-1 row-start-1 w-full transition-opacity duration-500 ease-in-out ${
              index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <div className="relative h-full bg-brand-white border border-brand-sage rounded-xl p-8 sm:p-10 flex flex-col shadow-xs overflow-hidden">
              <FaQuoteLeft className="w-7 h-7 text-brand-forest mb-6 shrink-0" />

              <p className="text-brand-charcoal/85 text-base sm:text-lg leading-relaxed italic flex-grow">
                &quot;{testimonial.quote}&quot;
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-brand-sage shrink-0 mb-2">
                <div className="w-12 h-12 rounded-full bg-brand-ivory overflow-hidden shrink-0 border border-brand-sage">
                  {testimonial.avatar ? (
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.author_name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-forest font-semibold">
                      {testimonial.author_name.charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="text-brand-charcoal font-semibold text-sm uppercase tracking-wide">
                    {testimonial.author_name}
                  </h4>
                  <p className="text-brand-forest text-xs font-medium mt-0.5">
                    {testimonial.author_role}
                  </p>
                </div>
              </div>

              {index === currentIndex && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-brand-sage">
                  <div
                    key={`progress-${currentIndex}`}
                    className="h-full bg-brand-gold animate-slider-progress"
                  ></div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {testimonials.length > 1 && (
        <div className="flex items-center gap-2.5 mt-5 justify-end">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-charcoal hover:text-brand-forest hover:bg-brand-ivory hover:border-brand-forest transition-colors"
            aria-label="Previous Testimonial"
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-lg bg-brand-white border border-brand-sage flex items-center justify-center text-brand-charcoal hover:text-brand-forest hover:bg-brand-ivory hover:border-brand-forest transition-colors"
            aria-label="Next Testimonial"
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
