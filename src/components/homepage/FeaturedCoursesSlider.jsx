"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiCalendar,
  FiTag,
  FiArrowRight,
  FiBookOpen,
} from "react-icons/fi";

export default function FeaturedCoursesSlider({ courses }) {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);

    const firstCard = el.firstElementChild;
    if (firstCard) {
      const cardWidth = firstCard.getBoundingClientRect().width + 24;
      if (cardWidth > 0) {
        const index = Math.round(el.scrollLeft / cardWidth);
        setActiveIndex(Math.max(0, Math.min(index, courses.length - 1)));
      }
    }
  }, [courses.length]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState, courses]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width + 24
      : el.clientWidth;
    el.scrollBy({
      left: direction * cardWidth,
      behavior: "smooth",
    });
  };

  const scrollToCard = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const cardWidth = firstCard
      ? firstCard.getBoundingClientRect().width + 24
      : el.clientWidth;
    el.scrollTo({
      left: index * cardWidth,
      behavior: "smooth",
    });
  };

  if (!courses || courses.length === 0) return null;

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course) => (
          <div
            key={course.id || course.slug}
            className="min-w-full sm:min-w-[calc((100%-1.5rem)/2)] lg:min-w-[calc((100%-3rem)/3)] snap-start"
          >
            <article className="group flex flex-col h-full bg-brand-white rounded-xl overflow-hidden border border-brand-sage shadow-xs hover:border-brand-forest/40 transition-colors duration-200">
              <div className="relative w-full aspect-video overflow-hidden bg-brand-ivory flex items-center justify-center border-b border-brand-sage">
                {course.banner_image_url ? (
                  <img
                    src={course.banner_image_url}
                    alt={course.title || "Course banner"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full bg-brand-ivory flex items-center justify-center">
                    <FiBookOpen className="w-8 h-8 text-brand-charcoal/35" />
                  </div>
                )}
              </div>

              <div className="p-6 flex flex-col grow">
                {(course.tier_name || course.format) && (
                  <div className="flex justify-between items-start mb-3 gap-3">
                    {course.tier_name ? (
                      <p className="text-[11px] font-semibold text-brand-forest uppercase tracking-wider mt-1">
                        {course.tier_name}
                      </p>
                    ) : (
                      <span />
                    )}
                    {course.format && (
                      <span className="text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-brand-sage/45 border border-brand-sage shrink-0 text-brand-forest">
                        {course.format}
                      </span>
                    )}
                  </div>
                )}

                <h3 className="text-lg sm:text-xl font-semibold text-brand-charcoal leading-snug mb-4 line-clamp-2">
                  {course.title}
                </h3>

                <div className="space-y-2.5 mb-6">
                  {course.duration && (
                    <div className="flex items-center gap-2.5 text-sm text-brand-charcoal/75">
                      <FiClock className="w-4 h-4 text-brand-forest shrink-0" />
                      <span>{course.duration}</span>
                    </div>
                  )}
                  {course.schedule && (
                    <div className="flex items-center gap-2.5 text-sm text-brand-charcoal/75">
                      <FiCalendar className="w-4 h-4 text-brand-forest shrink-0" />
                      <span>{course.schedule}</span>
                    </div>
                  )}
                  {course.price && (
                    <div className="flex items-center gap-2.5 text-sm text-brand-charcoal/75">
                      <FiTag className="w-4 h-4 text-brand-forest shrink-0" />
                      <span className="font-semibold text-brand-charcoal">
                        Course Fee: ৳ {Number(course.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-brand-sage/70">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline underline-offset-4"
                  >
                    <span>Course Details</span>
                    <FiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        ))}
      </div>

      {courses.length > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          {/* Mobile / Tablet Dot Indicators */}
          <div className="flex items-center gap-1.5 lg:hidden">
            {courses.map((course, idx) => (
              <button
                key={course.id || course.slug || idx}
                type="button"
                onClick={() => scrollToCard(idx)}
                aria-label={`Go to course ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeIndex
                    ? "w-6 bg-brand-forest"
                    : "w-2 bg-brand-sage hover:bg-brand-forest/50"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollPrev}
              aria-label="Previous featured courses"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                canScrollPrev
                  ? "bg-brand-white border-brand-sage text-brand-charcoal hover:bg-brand-ivory hover:text-brand-forest hover:border-brand-forest cursor-pointer"
                  : "bg-brand-ivory/60 border-brand-sage/60 text-brand-charcoal/30 cursor-not-allowed"
              }`}
            >
              <FiChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollNext}
              aria-label="Next featured courses"
              className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
                canScrollNext
                  ? "bg-brand-white border-brand-sage text-brand-charcoal hover:bg-brand-ivory hover:text-brand-forest hover:border-brand-forest cursor-pointer"
                  : "bg-brand-ivory/60 border-brand-sage/60 text-brand-charcoal/30 cursor-not-allowed"
              }`}
            >
              <FiChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
