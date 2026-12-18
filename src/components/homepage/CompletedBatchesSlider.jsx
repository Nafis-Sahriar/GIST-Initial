"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import BatchCard from "@/components/batches/BatchCard";

export default function CompletedBatchesSlider({ batches }) {
  const trackRef = useRef(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, batches]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction * cardWidth,
      behavior: "smooth",
    });
  };

  if (!batches || batches.length === 0) return null;

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={updateScrollButtons}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {batches.map((batch) => (
          <div
            key={batch.id || batch.slug}
            className="min-w-[85%] sm:min-w-[48%] lg:min-w-[calc((100%-3rem)/3)] snap-start"
          >
            <BatchCard batch={batch} />
          </div>
        ))}
      </div>

      {batches.length > 1 && (
        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollPrev}
            aria-label="Previous completed batches"
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
              canScrollPrev
                ? "bg-brand-white border-brand-sage text-brand-charcoal hover:bg-brand-ivory hover:text-brand-forest hover:border-brand-forest"
                : "bg-brand-ivory/60 border-brand-sage/60 text-brand-charcoal/30 cursor-not-allowed"
            }`}
          >
            <FiChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollNext}
            aria-label="Next completed batches"
            className={`w-10 h-10 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
              canScrollNext
                ? "bg-brand-white border-brand-sage text-brand-charcoal hover:bg-brand-ivory hover:text-brand-forest hover:border-brand-forest"
                : "bg-brand-ivory/60 border-brand-sage/60 text-brand-charcoal/30 cursor-not-allowed"
            }`}
          >
            <FiChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
