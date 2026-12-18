"use client";

import { useState, useEffect, useCallback } from "react";
import { FiX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function BatchGallery({ images, batchName }) {
  const validImages = Array.isArray(images)
    ? images.filter((url) => typeof url === "string" && url.trim().length > 0)
    : [];

  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : prev === 0 ? validImages.length - 1 : prev - 1
    );
  }, [validImages.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % validImages.length
    );
  }, [validImages.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  if (validImages.length === 0) {
    return null;
  }

  return (
    <section className="py-16 border-t border-brand-sage bg-brand-white">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-2">
            BATCH GALLERY
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal tracking-tight">
            Moments from this Cohort
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {validImages.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative rounded-xl overflow-hidden border border-brand-sage aspect-[4/3] bg-brand-ivory text-left focus:outline-none focus:ring-2 focus:ring-brand-forest"
              aria-label={`Open photo ${index + 1} of ${validImages.length} from ${batchName || "this cohort"}`}
            >
              <img
                src={src}
                alt={`${batchName || "Completed batch"} photo ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${batchName || "Batch"} photo gallery lightbox`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors z-10"
          >
            <FiX className="w-5 h-5" />
          </button>

          {validImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors z-10"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white flex items-center justify-center transition-colors z-10"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={validImages[activeIndex]}
              alt={`${batchName || "Completed batch"} photo ${activeIndex + 1}`}
              className="max-w-full max-h-[82vh] object-contain rounded-xl border border-white/10"
            />
            <p className="mt-4 text-xs font-medium text-white/75">
              {activeIndex + 1} / {validImages.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
