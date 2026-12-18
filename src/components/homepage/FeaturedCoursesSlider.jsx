"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import CourseCard from "@/components/courses/CourseCard";

export default function FeaturedCoursesSlider({ courses = [] }) {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const safeCourses = Array.isArray(courses) ? courses.filter(Boolean) : [];
  const courseCount = safeCourses.length;

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);

    const firstCard = el.firstElementChild;
    if (firstCard && courseCount > 0) {
      const cardWidth = firstCard.getBoundingClientRect().width + 24;
      if (cardWidth > 0) {
        const index = Math.round(el.scrollLeft / cardWidth);
        setActiveIndex(Math.max(0, Math.min(index, courseCount - 1)));
      }
    }
  }, [courseCount]);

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

  if (courseCount === 0) return null;

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateScrollState}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {safeCourses.map((course) => (
          <div
            key={course.id || course.slug}
            className="min-w-full sm:min-w-[calc((100%-1.5rem)/2)] lg:min-w-[calc((100%-3rem)/3)] snap-start"
          >
            <CourseCard course={course} />
          </div>
        ))}
      </div>

      {courseCount > 1 && (
        <div className="mt-6 flex items-center justify-between gap-4">
          {/* Mobile / Tablet Dot Indicators */}
          <div className="flex items-center gap-1.5 lg:hidden">
            {safeCourses.map((course, idx) => (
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
