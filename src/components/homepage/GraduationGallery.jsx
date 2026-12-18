"use client";

import { useState } from "react";
import Link from "next/link";
import { FiX } from "react-icons/fi";

export default function GraduationGallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  const galleryImages = [
    "/image1.jpg",
    "/image2.jpg",
    "/image3.jpg",
    "/image4.jpg",
    "/image5.jpg",
  ];

  return (
    <section className="py-20 sm:py-24 bg-brand-white border-b border-brand-sage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-12 text-center flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight">
            Celebrating our{" "}
            <span className="text-brand-forest">Batch 1 Graduates.</span>
          </h2>

          <p className="mt-5 text-brand-charcoal/75 max-w-2xl mx-auto leading-relaxed text-sm sm:text-base">
            A glimpse into the convocation ceremony of our Batch 1 Graduates and successful completion of the Greenery Institute 14 Day Solar PV and EV Charger flagship program.
          </p>
        </div>

        {/* Main Full-Width Group Photo */}
        <div
          className="w-full h-[350px] sm:h-[450px] lg:h-[600px] relative rounded-2xl overflow-hidden shadow-xs mb-6 group border border-brand-sage bg-brand-white cursor-pointer"
          onClick={() => setSelectedImage("/flagshipBanner.png")}
        >
          <img
            src="/flagshipBanner.png"
            alt="Greenery Institute Graduation Group"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none"></div>
        </div>

        {/* Bottom 5 Photos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          {galleryImages.map((src, index) => (
            <div
              key={index}
              className={`relative h-40 sm:h-48 rounded-xl overflow-hidden border border-brand-sage bg-brand-white group cursor-pointer ${index === 4 ? "hidden lg:block" : ""}`}
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Recent program highlight ${index + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="mt-12 flex justify-center">
          <Link
            href="/about/photo-gallery"
            className="group inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors duration-200"
          >
            <span>View More</span>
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
      </div>

      {/* Full-Screen Modal Overlay */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6 transition-opacity duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative w-full max-w-5xl flex justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 sm:-right-8 lg:-right-12 text-brand-white/80 hover:text-brand-white transition-colors p-2"
              aria-label="Close image"
            >
              <FiX className="w-8 h-8" />
            </button>

            <img
              src={selectedImage}
              alt="Expanded gallery view"
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-sm"
            />
          </div>
        </div>
      )}
    </section>
  );
}
