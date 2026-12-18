"use client";

import { useState } from "react";
import { FiImage, FiX } from "react-icons/fi";

export default function GalleryGrid({ galleryData }) {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {galleryData.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group flex flex-col bg-brand-white rounded-xl overflow-hidden border border-brand-sage shadow-xs hover:border-brand-forest/40 transition-colors duration-200 cursor-pointer h-full"
          >
            <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-brand-ivory">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {item.category && (
                <div className="absolute top-3 left-3 bg-brand-white/95 border border-brand-sage px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                  <FiImage className="w-3 h-3 text-brand-forest" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-forest">
                    {item.category}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-lg font-semibold text-brand-charcoal leading-tight mb-2 truncate">
                {item.title}
              </h3>

              {item.description && (
                <p className="text-sm text-brand-charcoal/75 leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 transition-opacity duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-brand-white rounded-2xl overflow-hidden shadow-sm border border-brand-sage flex flex-col lg:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 bg-brand-white/95 hover:bg-brand-white text-brand-charcoal border border-brand-sage rounded-lg p-2 transition-colors"
              aria-label="Close modal"
            >
              <FiX className="w-5 h-5" />
            </button>

            <div className="w-full lg:w-3/5 bg-brand-ivory flex items-center justify-center relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-auto max-h-[45vh] lg:max-h-[90vh] object-cover"
              />
            </div>

            <div className="w-full lg:w-2/5 p-8 lg:p-10 flex flex-col overflow-y-auto">
              {selectedItem.category && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
                  {selectedItem.category}
                </p>
              )}

              <h3 className="text-2xl sm:text-3xl font-semibold text-brand-charcoal mb-4 leading-tight">
                {selectedItem.title}
              </h3>

              <div className="h-px w-full bg-brand-sage mb-6"></div>

              <p className="text-brand-charcoal/75 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                {selectedItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
