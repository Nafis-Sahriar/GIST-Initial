"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function InfrastructureGallery({ items = [] }) {
  const safeItems = useMemo(
    () => (Array.isArray(items) ? items.filter(Boolean) : []),
    [items]
  );

  const imageIndexes = useMemo(
    () =>
      safeItems
        .map((item, idx) =>
          typeof item?.imageUrl === "string" && item.imageUrl.trim().length > 0
            ? idx
            : -1
        )
        .filter((idx) => idx !== -1),
    [safeItems]
  );

  const [activeIndex, setActiveIndex] = useState(null);

  const closeModal = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    if (imageIndexes.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const pos = imageIndexes.indexOf(prev);
      const prevPos = pos <= 0 ? imageIndexes.length - 1 : pos - 1;
      return imageIndexes[prevPos];
    });
  }, [imageIndexes]);

  const showNext = useCallback(() => {
    if (imageIndexes.length <= 1) return;
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const pos = imageIndexes.indexOf(prev);
      const nextPos = (pos + 1) % imageIndexes.length;
      return imageIndexes[nextPos];
    });
  }, [imageIndexes]);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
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
  }, [activeIndex, closeModal, showPrev, showNext]);

  if (safeItems.length === 0) {
    return null;
  }

  const activeItem = activeIndex !== null ? safeItems[activeIndex] : null;
  const activeImageUrl =
    typeof activeItem?.imageUrl === "string" && activeItem.imageUrl.trim()
      ? activeItem.imageUrl.trim()
      : null;
  const activeTitle =
    typeof activeItem?.title === "string" && activeItem.title.trim()
      ? activeItem.title.trim()
      : null;
  const activeDesc =
    typeof activeItem?.description === "string" && activeItem.description.trim()
      ? activeItem.description.trim()
      : null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {safeItems.map((item, index) => {
          const imageUrl =
            typeof item?.imageUrl === "string" && item.imageUrl.trim()
              ? item.imageUrl.trim()
              : null;
          const itemTitle =
            typeof item?.title === "string" && item.title.trim()
              ? item.title.trim()
              : null;
          const itemDesc =
            typeof item?.description === "string" && item.description.trim()
              ? item.description.trim()
              : null;

          return (
            <article
              key={item?.id || `${itemTitle || "infra"}-${index}`}
              className="flex flex-col"
            >
              {imageUrl && (
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={
                    itemTitle
                      ? `View larger image of ${itemTitle}`
                      : `View facility image ${index + 1}`
                  }
                  className="group relative w-full aspect-video rounded-xl overflow-hidden border border-brand-sage bg-brand-ivory cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-brand-forest"
                >
                  <img
                    src={imageUrl}
                    alt={itemTitle || "GIST Campus Infrastructure"}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              )}

              {(itemTitle || itemDesc) && (
                <div className={imageUrl ? "mt-4" : ""}>
                  {itemTitle && (
                    <h2 className="text-lg sm:text-xl font-semibold text-brand-charcoal">
                      {itemTitle}
                    </h2>
                  )}
                  {itemDesc && (
                    <p className="mt-2 text-sm sm:text-base text-brand-charcoal/75 leading-relaxed">
                      {itemDesc}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Image Preview Modal */}
      {activeIndex !== null && activeImageUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTitle || "Infrastructure image preview"}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-5xl bg-brand-white border border-brand-sage rounded-2xl overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar with Cross Close Icon */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-brand-sage bg-brand-white">
              <p className="text-sm sm:text-base font-semibold text-brand-charcoal truncate">
                {activeTitle || "Campus Infrastructure"}
              </p>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="w-9 h-9 rounded-lg border border-brand-sage bg-brand-white text-brand-charcoal hover:text-brand-forest hover:border-brand-forest flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            {/* Enlarged Image */}
            <div className="relative bg-brand-charcoal flex items-center justify-center">
              <img
                src={activeImageUrl}
                alt={activeTitle || "GIST Campus Infrastructure"}
                className="w-full max-h-[72vh] object-contain"
              />

              {imageIndexes.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-brand-white/95 border border-brand-sage text-brand-charcoal hover:text-brand-forest hover:border-brand-forest flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-brand-white/95 border border-brand-sage text-brand-charcoal hover:text-brand-forest hover:border-brand-forest flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <FiChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {activeDesc && (
              <div className="px-5 py-4 border-t border-brand-sage bg-brand-white">
                <p className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                  {activeDesc}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
