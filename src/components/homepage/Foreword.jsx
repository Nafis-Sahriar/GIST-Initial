"use client";

import { useState, useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { FiX } from "react-icons/fi";

const FOUNDER_QUOTE =
  "“Bangladesh stands at a historic crossroads. As the world pivots toward renewable energy and electric mobility, our nation has the opportunity — and the responsibility — to develop the skilled workforce that will lead this transformation.”";

export default function Foreword() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const quoteRef = useRef(null);
  const isInView = useInView(quoteRef, { once: true, amount: 0.25 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setTypedCount((prev) => {
        if (prev >= FOUNDER_QUOTE.length) {
          clearInterval(timer);
          return FOUNDER_QUOTE.length;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [isInView, shouldReduceMotion]);

  const displayedQuote = shouldReduceMotion
    ? FOUNDER_QUOTE
    : FOUNDER_QUOTE.slice(0, typedCount);
  const isTyping =
    !shouldReduceMotion && isInView && typedCount < FOUNDER_QUOTE.length;

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      <section className="relative w-full bg-brand-white text-brand-charcoal overflow-hidden border-b border-brand-sage">
        <div className="relative z-10 w-[92%] max-w-7xl mx-auto py-14 sm:py-16 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
          {/* Left Column: Quote, Attribution & Read More */}
          <div className="lg:w-[56%] text-left">
            <blockquote
              ref={quoteRef}
              aria-label={FOUNDER_QUOTE}
              className="relative text-xl sm:text-2xl lg:text-[28px] font-semibold text-brand-charcoal leading-[1.45] tracking-tight"
            >
              {/* Invisible full quote reserves exact final height to prevent layout shift */}
              <span aria-hidden="true" className="invisible select-none block">
                {FOUNDER_QUOTE}
              </span>

              {/* Visible typewriter overlay */}
              <span aria-hidden="true" className="absolute inset-0">
                {displayedQuote}
                {isTyping && (
                  <span className="inline-block w-[2px] h-[0.9em] bg-brand-forest align-middle ml-1 animate-pulse" />
                )}
              </span>
            </blockquote>

            <div className="mt-7 sm:mt-9 space-y-0.5">
              <p className="text-sm sm:text-base font-bold text-brand-charcoal">
                Sanjid Shahnoor
              </p>
              <p className="text-sm text-brand-charcoal/75">
                Founder &amp; Managing Director
              </p>
              <p className="text-sm text-brand-charcoal/75">
                Greenery Energy Solution Ltd
              </p>
            </div>

            <div className="mt-7 sm:mt-8">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center px-7 py-2.5 rounded-full border border-brand-forest text-sm font-medium text-brand-forest hover:bg-brand-forest hover:text-brand-white transition-colors duration-200 cursor-pointer"
              >
                Read More
              </button>
            </div>
          </div>

          {/* Right Column: Founder Portrait Centered Horizontally & Vertically */}
          <div className="w-full lg:w-[44%] flex items-center justify-center">
            <img
              src="https://res.cloudinary.com/oystux7x/image/upload/v1797238235/sanjid_icruuy.png"
              alt="Sanjid Shahnoor — Founder & Managing Director"
              loading="lazy"
              decoding="async"
              className="block w-[270px] sm:w-[320px] lg:w-[380px] h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Full Founder's Message Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-message-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-brand-white border border-brand-sage rounded-2xl p-6 sm:p-10 shadow-xl text-brand-charcoal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-brand-sage">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-1">
                  A Message from the Founder
                </p>
                <h3
                  id="founder-message-title"
                  className="text-xl sm:text-2xl font-bold text-brand-charcoal tracking-tight"
                >
                  Sanjid Shahnoor
                </h3>
                <p className="text-sm text-brand-charcoal/70 mt-0.5">
                  Founder &amp; Managing Director · Greenery Energy Solution Ltd
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close founder message"
                className="w-9 h-9 rounded-lg border border-brand-sage bg-brand-ivory/60 hover:bg-brand-ivory text-brand-charcoal flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
              <p>
                Bangladesh stands at a historic crossroads. As the world pivots
                toward renewable energy and electric mobility, our nation has
                the opportunity — and the responsibility — to develop the
                skilled workforce that will lead this transformation.
              </p>
              <p>
                The energy transition is not merely a technological challenge;
                it is a human capital challenge. Bangladesh, with its ambitious{" "}
                <span className="font-semibold text-brand-charcoal">
                  40% renewable energy target by 2041
                </span>{" "}
                and rapidly expanding EV market, needs trained solar PV
                engineers, EV charging technicians, battery specialists and
                clean-energy project managers — far more than the market
                currently supplies.
              </p>
              <p>
                We invite students, working professionals, and industry partners
                to join us in building Bangladesh&apos;s green economy — one
                skilled professional at a time.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-brand-sage">
              <p className="text-sm font-semibold text-brand-charcoal">
                — Sanjid Shahnoor · Dhaka · May 2026
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
