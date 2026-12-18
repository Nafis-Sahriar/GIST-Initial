"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { FiArrowRight, FiX, FiExternalLink } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";

const ALL_STORIES_LABEL = "All Stories";

function cleanString(value) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

function getInitials(name) {
  const cleaned = cleanString(name);
  if (!cleaned) return "G";
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function SuccessStoriesArchive({ stories }) {
  const [activeCategory, setActiveCategory] = useState(ALL_STORIES_LABEL);
  const [selectedStory, setSelectedStory] = useState(null);

  const categories = useMemo(() => {
    if (!Array.isArray(stories)) return [];
    const unique = [];
    for (const story of stories) {
      const cat = cleanString(story?.category);
      if (cat && !unique.includes(cat)) {
        unique.push(cat);
      }
    }
    return unique;
  }, [stories]);

  const showFilterBar = categories.length > 1;
  const filterTabs = [ALL_STORIES_LABEL, ...categories];

  const filteredStories = useMemo(() => {
    if (!Array.isArray(stories)) return [];
    if (activeCategory === ALL_STORIES_LABEL) return stories;
    return stories.filter(
      (story) => cleanString(story?.category) === activeCategory
    );
  }, [stories, activeCategory]);

  const closeModal = useCallback(() => {
    setSelectedStory(null);
  }, []);

  useEffect(() => {
    if (!selectedStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedStory, closeModal]);

  const modalRoleCompany = selectedStory
    ? [
        cleanString(selectedStory.current_role),
        cleanString(selectedStory.company_name),
      ]
        .filter(Boolean)
        .join(" · ")
    : null;

  const modalMetaParts = selectedStory
    ? [
        cleanString(selectedStory.student_name),
        modalRoleCompany || null,
        cleanString(selectedStory.course_completed),
        cleanString(selectedStory.batch_label),
        cleanString(selectedStory.location),
      ].filter(Boolean)
    : [];

  return (
    <div>
      {/* Dynamic Category Filter Tabs */}
      {showFilterBar && (
        <div
          className="mb-10 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter success stories by category"
        >
          {filterTabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab)}
                className={`rounded-lg px-4 py-2 text-sm font-medium border transition-colors duration-200 ${
                  isActive
                    ? "bg-brand-forest text-brand-white border-brand-forest"
                    : "bg-brand-white text-brand-charcoal border-brand-sage hover:bg-brand-ivory"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      )}

      {/* Story Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStories.map((story) => {
          const imageUrl = cleanString(story?.student_image_url);
          const studentName = cleanString(story?.student_name);
          const roleCompany = [
            cleanString(story?.current_role),
            cleanString(story?.company_name),
          ]
            .filter(Boolean)
            .join(" · ");
          const category = cleanString(story?.category);
          const highlight = cleanString(story?.achievement_highlight);
          const title = cleanString(story?.title);
          const shortSummary = cleanString(story?.short_summary);
          const fullStory = cleanString(story?.full_story);
          const quote = cleanString(story?.quote);
          const linkedinUrl = cleanString(story?.linkedin_url);
          const courseBatch = [
            cleanString(story?.course_completed),
            cleanString(story?.batch_label),
          ]
            .filter(Boolean)
            .join(" · ");
          const canReadStory = Boolean(fullStory || quote || shortSummary);

          return (
            <article
              key={story.id || story.slug}
              className="flex flex-col h-full bg-brand-white border border-brand-sage rounded-xl p-6 shadow-xs hover:border-brand-forest/40 transition-colors duration-200"
            >
              {/* 1. Compact Identity Header */}
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-brand-ivory border border-brand-sage shrink-0 flex items-center justify-center">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={studentName || "GIST Graduate"}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-brand-sage text-brand-forest text-sm font-semibold">
                      {getInitials(studentName)}
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  {studentName && (
                    <h3 className="text-base font-semibold text-brand-charcoal truncate">
                      {studentName}
                    </h3>
                  )}
                  {roleCompany && (
                    <p className="text-sm text-brand-charcoal/75 leading-snug line-clamp-2 mt-0.5">
                      {roleCompany}
                    </p>
                  )}
                </div>
              </div>

              {/* 2. Category & Highlight */}
              {category && (
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-forest mt-4">
                  {category}
                </p>
              )}

              {highlight && (
                <div className="mt-2">
                  <span className="inline-block text-xs font-medium text-brand-charcoal bg-brand-ivory border border-brand-gold/50 rounded-lg px-2.5 py-1">
                    {highlight}
                  </span>
                </div>
              )}

              {/* 3. Headline & Summary */}
              {title && (
                <h4 className="mt-3 text-lg font-semibold text-brand-charcoal leading-snug line-clamp-2">
                  {title}
                </h4>
              )}

              {shortSummary && (
                <p className="mt-2 text-sm text-brand-charcoal/75 leading-relaxed line-clamp-3">
                  {shortSummary}
                </p>
              )}

              {/* 4. Course / Batch Meta */}
              {courseBatch && (
                <p className="mt-4 text-xs text-brand-charcoal/60">{courseBatch}</p>
              )}

              {/* 5. Card Footer */}
              {(canReadStory || linkedinUrl) && (
                <div className="mt-auto pt-4 border-t border-brand-sage/60 flex items-center justify-between gap-3">
                  {canReadStory ? (
                    <button
                      type="button"
                      onClick={() => setSelectedStory(story)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Read Story</span>
                      <FiArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ) : (
                    <span />
                  )}

                  {linkedinUrl && (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${studentName || "Graduate"} LinkedIn profile`}
                      className="text-brand-charcoal/45 hover:text-brand-forest transition-colors p-1"
                    >
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Accessible "Read Story" Modal */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-story-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-brand-white border border-brand-sage rounded-2xl shadow-xl p-6 sm:p-8 max-h-[85svh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close story modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-lg border border-brand-sage bg-brand-white hover:bg-brand-ivory hover:border-brand-forest text-brand-charcoal flex items-center justify-center transition-colors"
            >
              <FiX className="w-4 h-4" />
            </button>

            {cleanString(selectedStory.category) && (
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-2">
                {cleanString(selectedStory.category)}
              </p>
            )}

            {cleanString(selectedStory.title) && (
              <h3
                id="success-story-modal-title"
                className="text-xl sm:text-2xl font-bold text-brand-charcoal pr-10 leading-snug"
              >
                {cleanString(selectedStory.title)}
              </h3>
            )}

            {modalMetaParts.length > 0 && (
              <p className="mt-3 pb-4 border-b border-brand-sage text-xs sm:text-sm text-brand-charcoal/65 leading-relaxed">
                {modalMetaParts.join(" · ")}
              </p>
            )}

            {cleanString(selectedStory.quote) && (
              <blockquote className="my-5 pl-4 border-l-4 border-brand-gold">
                <p className="text-base sm:text-lg font-semibold text-brand-charcoal leading-snug">
                  &ldquo;{cleanString(selectedStory.quote)}&rdquo;
                </p>
              </blockquote>
            )}

            {(cleanString(selectedStory.full_story) ||
              cleanString(selectedStory.short_summary)) && (
              <p className="mt-4 text-base text-brand-charcoal/80 leading-relaxed whitespace-pre-line">
                {cleanString(selectedStory.full_story) ||
                  cleanString(selectedStory.short_summary)}
              </p>
            )}

            {cleanString(selectedStory.linkedin_url) && (
              <div className="mt-6 pt-4 border-t border-brand-sage/60">
                <a
                  href={cleanString(selectedStory.linkedin_url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:underline underline-offset-4"
                >
                  <FaLinkedin className="w-4 h-4" />
                  <span>View LinkedIn Profile</span>
                  <FiExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
