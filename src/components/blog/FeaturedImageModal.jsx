"use client";

import { useState, useEffect } from "react";
import { FiX, FiZoomIn } from "react-icons/fi";

export default function FeaturedImageModal({ imageUrl, altText }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!imageUrl) return null;

  return (
    <>
      <div
        className="group relative w-full aspect-video rounded-2xl overflow-hidden mb-12 shadow-xs border border-brand-sage cursor-pointer bg-brand-white flex items-center justify-center"
        onClick={() => setIsOpen(true)}
      >
        <img
          src={imageUrl}
          alt={altText || "Featured Blog Image"}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 bg-brand-white/95 text-brand-charcoal rounded-lg p-2.5 border border-brand-sage shadow-sm transition-opacity duration-200">
            <FiZoomIn className="w-5 h-5 text-brand-forest" />
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setIsOpen(false)}
        >
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 sm:top-8 sm:right-8 w-11 h-11 flex items-center justify-center rounded-lg bg-white/10 text-white border border-white/15 hover:bg-white/20 transition-colors duration-200 z-[101]"
            aria-label="Close image"
          >
            <FiX className="w-6 h-6" />
          </button>

          <img
            src={imageUrl}
            alt={altText || "Expanded Blog Image"}
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
