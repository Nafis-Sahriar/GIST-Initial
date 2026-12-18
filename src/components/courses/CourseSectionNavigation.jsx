"use client";

import { useEffect, useState } from "react";

export default function CourseSectionNavigation({ sections = [] }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || "");

  useEffect(() => {
    if (!Array.isArray(sections) || sections.length === 0) return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-140px 0px -55% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  if (!Array.isArray(sections) || sections.length === 0) return null;

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      setActiveId(id);
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      aria-label="Course sections"
      className="sticky top-20 sm:top-24 z-30 w-full bg-brand-white border-b border-brand-sage"
    >
      <div className="w-[92%] max-w-7xl mx-auto">
        <div className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {sections.map((section) => {
            const isActive = activeId === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => handleClick(e, section.id)}
                className={`relative py-3.5 text-xs sm:text-sm whitespace-nowrap transition-colors shrink-0 ${
                  isActive
                    ? "font-semibold text-brand-forest"
                    : "font-medium text-brand-charcoal/70 hover:text-brand-forest"
                }`}
              >
                {section.label}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity duration-200 ${
                    isActive
                      ? "bg-brand-forest opacity-100"
                      : "bg-transparent opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
