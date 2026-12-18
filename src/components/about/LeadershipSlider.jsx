"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

export default function LeadershipSlider({ leaders }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);
  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const total = Array.isArray(leaders) ? leaders.length : 0;

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused || isMessageModalOpen) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 7000);

    return () => clearInterval(timer);
  }, [total, isPaused, isMessageModalOpen]);

  useEffect(() => {
    if (!isMessageModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMessageModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMessageModalOpen]);

  if (total === 0) return null;

  const leader = leaders[activeIndex];

  const handleKeyDown = (event) => {
    if (isMessageModalOpen) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event) => {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event) => {
    const touch = event.changedTouches?.[0];
    if (
      !touch ||
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      return;
    }

    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;

    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Trigger only on clear horizontal swipe (> 45px)
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const slideContent = (
    <div className="flex flex-col lg:flex-row lg:h-[420px]">
      {/* Left Side — Full-Bleed 1:1 Square Portrait Slot */}
      <div className="relative w-full aspect-square lg:w-[420px] lg:h-[420px] shrink-0 bg-brand-ivory overflow-hidden border-b lg:border-b-0 lg:border-r border-brand-sage">
        <img
          src={leader.avatar}
          alt={leader.name}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* Right Side — Editorial Message & Profile */}
      <div className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden bg-brand-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-forest">
            {leader.org}
          </p>

          <h2 className="text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight mt-1">
            {leader.name}
          </h2>
          <p className="text-sm sm:text-base font-medium text-brand-charcoal/65">
            {leader.role}
          </p>

          {leader.quote && (
            <blockquote className="my-4 pl-4 border-l-4 border-brand-gold">
              <p className="text-base sm:text-xl font-semibold text-brand-charcoal leading-snug">
                {leader.quote}
              </p>
            </blockquote>
          )}

          {leader.bio && (
            <div>
              <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed line-clamp-3">
                {leader.bio}
              </p>
              <button
                type="button"
                onClick={() => setIsMessageModalOpen(true)}
                className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-forest hover:underline underline-offset-4 cursor-pointer"
              >
                Read More
              </button>
            </div>
          )}
        </div>

        {Array.isArray(leader.tags) && leader.tags.length > 0 && (
          <div className="mt-4 pt-4 border-t border-brand-sage/60 flex flex-wrap gap-1.5">
            {leader.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 text-[11px] sm:text-xs font-medium rounded-lg bg-brand-sage/45 border border-brand-sage text-brand-charcoal"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      aria-roledescription="carousel"
      aria-label="Leadership spotlight"
      className="focus:outline-none"
    >
      {/* Compact Top Control Bar (Always Accessible on Mobile & Desktop) */}
      {total > 1 && (
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide progress">
            {leaders.map((member, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={member.name || idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${member.name}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "w-6 bg-brand-forest"
                      : "w-2 bg-brand-sage hover:bg-brand-charcoal/40"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous leader"
              className="w-9 h-9 rounded-lg border border-brand-sage bg-brand-white hover:border-brand-forest hover:bg-brand-ivory hover:text-brand-forest text-brand-charcoal flex items-center justify-center transition-colors duration-200"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next leader"
              className="w-9 h-9 rounded-lg border border-brand-sage bg-brand-white hover:border-brand-forest hover:bg-brand-ivory hover:text-brand-forest text-brand-charcoal flex items-center justify-center transition-colors duration-200"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Spotlight Card (Fixed Sizing + Touch Swipe) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="lg:h-[420px] bg-brand-white border border-brand-sage rounded-2xl shadow-sm overflow-hidden"
      >
        {shouldReduceMotion ? (
          slideContent
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={leader.name || activeIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {slideContent}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Desktop Leader Selector Strip */}
      {total > 1 && (
        <div
          className="hidden md:grid md:grid-cols-3 gap-3 mt-4"
          role="tablist"
          aria-label="Select leadership member"
        >
          {leaders.map((member, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={member.name || idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative text-left rounded-xl border p-3.5 transition-all duration-200 flex items-center gap-3 overflow-hidden ${
                  isActive
                    ? "bg-brand-ivory/50 border-brand-forest ring-1 ring-brand-forest shadow-xs"
                    : "bg-brand-ivory border-brand-sage hover:border-brand-forest/40 opacity-80 hover:opacity-100"
                }`}
              >
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-forest" />
                )}
                <img
                  src={member.avatar}
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 rounded-full object-cover object-top border border-brand-sage shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-brand-charcoal truncate">
                    {member.name}
                  </p>
                  <p className="text-xs text-brand-charcoal/65 truncate mt-0.5">
                    {member.role}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Message-Only "Read More" Modal */}
      {isMessageModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-message-modal-title"
          onClick={() => setIsMessageModalOpen(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-brand-white border border-brand-sage rounded-2xl shadow-xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-brand-sage">
              <div>
                <h3
                  id="leader-message-modal-title"
                  className="text-xl sm:text-2xl font-bold text-brand-charcoal tracking-tight"
                >
                  {leader.name}
                </h3>
                <p className="text-sm font-medium text-brand-charcoal/65 mt-0.5">
                  {leader.role}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMessageModalOpen(false)}
                aria-label="Close message modal"
                className="w-9 h-9 rounded-lg border border-brand-sage bg-brand-white hover:border-brand-forest hover:bg-brand-ivory text-brand-charcoal flex items-center justify-center shrink-0 transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            {leader.quote && (
              <blockquote className="my-5 pl-4 border-l-4 border-brand-gold">
                <p className="text-lg sm:text-xl font-semibold text-brand-charcoal leading-snug">
                  {leader.quote}
                </p>
              </blockquote>
            )}

            <p className="text-base text-brand-charcoal/75 leading-relaxed whitespace-pre-line">
              {leader.bio}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
