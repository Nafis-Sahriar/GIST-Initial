"use client";

import { useState } from "react";
import { FiChevronDown, FiTool } from "react-icons/fi";
import {
  cleanArray,
  cleanText,
  formatTrainingMode,
} from "@/lib/utils/courseHelpers";

export default function ModuleCurriculum({ units = [] }) {
  const validUnits = Array.isArray(units) ? units.filter(Boolean) : [];
  const [openIds, setOpenIds] = useState(() =>
    validUnits[0]?.id ? [validUnits[0].id] : ["module-0"]
  );

  if (validUnits.length === 0) return null;

  const allIds = validUnits.map((u, idx) => u.id || `module-${idx}`);
  const allOpen = allIds.every((id) => openIds.includes(id));

  const toggleUnit = (id) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : allIds);
  };

  return (
    <div>
      {validUnits.length > 1 && (
        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={toggleAll}
            className="text-xs font-semibold text-brand-forest hover:underline underline-offset-4"
          >
            {allOpen ? "Collapse All Modules" : "Expand All Modules"}
          </button>
        </div>
      )}

      <div className="space-y-3">
        {validUnits.map((unit, idx) => {
          const unitId = unit.id || `module-${idx}`;
          const isOpen = openIds.includes(unitId);
          const modNum = unit.moduleNumber ?? unit.module ?? idx + 1;
          const title = cleanText(unit.title) || `Module ${modNum}`;
          const description = cleanText(unit.description);
          const modeLabel = formatTrainingMode(unit.mode);
          const durationLabel = cleanText(unit.duration);
          const items = cleanArray(unit.activities || unit.topics);
          const practicalOutput = cleanText(unit.practicalOutput);

          return (
            <div
              key={unitId}
              className="bg-brand-white border border-brand-sage rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleUnit(unitId)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-brand-ivory/60 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand-forest">
                      Module {String(modNum).padStart(2, "0")}
                    </span>

                    {modeLabel && (
                      <span className="px-2 py-0.5 rounded-md bg-brand-ivory border border-brand-sage text-[11px] font-semibold text-brand-charcoal/80">
                        {modeLabel}
                      </span>
                    )}

                    {durationLabel && (
                      <span className="text-xs text-brand-charcoal/65">
                        {durationLabel}
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-brand-charcoal leading-snug">
                    {title}
                  </h3>
                </div>

                <FiChevronDown
                  className={`w-5 h-5 text-brand-charcoal/60 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-3 border-t border-brand-sage/70">
                  {description && (
                    <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed mb-4">
                      {description}
                    </p>
                  )}

                  {items.length > 0 && (
                    <ul className="space-y-2.5">
                      {items.map((activity, aIdx) => (
                        <li
                          key={`${activity}-${aIdx}`}
                          className="flex items-start gap-3"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-brand-forest mt-2.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="text-sm sm:text-base text-brand-charcoal/80 leading-relaxed">
                            {activity}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {practicalOutput && (
                    <div className="mt-4 p-4 rounded-xl bg-brand-ivory border border-brand-sage border-l-4 border-l-brand-gold flex items-start gap-2.5">
                      <FiTool
                        className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="text-xs sm:text-sm text-brand-charcoal">
                        <span className="font-semibold text-brand-forest">
                          Practical Output:{" "}
                        </span>
                        <span className="text-brand-charcoal/85">
                          {practicalOutput}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
