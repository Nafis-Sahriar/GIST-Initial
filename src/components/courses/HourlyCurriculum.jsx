"use client";

import { useMemo, useState } from "react";
import { FiChevronDown, FiClock, FiTool } from "react-icons/fi";
import {
  cleanArray,
  cleanText,
  formatTrainingMode,
} from "@/lib/utils/courseHelpers";

export default function HourlyCurriculum({ units = [] }) {
  const validUnits = Array.isArray(units) ? units.filter(Boolean) : [];

  const dayGroups = useMemo(() => {
    const groupsMap = new Map();

    validUnits.forEach((unit, idx) => {
      const hasDay = unit.day != null && !Number.isNaN(Number(unit.day));
      const groupKey = hasDay ? `day-${unit.day}` : "sessions";
      const groupTitle = hasDay
        ? `Day ${String(unit.day).padStart(2, "0")}`
        : "Hourly Sessions";

      if (!groupsMap.has(groupKey)) {
        groupsMap.set(groupKey, {
          key: groupKey,
          title: groupTitle,
          slots: [],
        });
      }

      groupsMap.get(groupKey).slots.push({
        ...unit,
        _fallbackId: unit.id || `hour-${idx}`,
      });
    });

    return Array.from(groupsMap.values());
  }, [validUnits]);

  const [openGroups, setOpenGroups] = useState(() =>
    dayGroups[0] ? [dayGroups[0].key] : []
  );

  if (dayGroups.length === 0) return null;

  const allKeys = dayGroups.map((g) => g.key);
  const allOpen = allKeys.every((key) => openGroups.includes(key));

  const toggleGroup = (key) => {
    setOpenGroups((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const toggleAll = () => {
    setOpenGroups(allOpen ? [] : allKeys);
  };

  return (
    <div>
      {dayGroups.length > 1 && (
        <div className="flex justify-end mb-3">
          <button
            type="button"
            onClick={toggleAll}
            className="text-xs font-semibold text-brand-forest hover:underline underline-offset-4"
          >
            {allOpen ? "Collapse All" : "Expand All"}
          </button>
        </div>
      )}

      <div className="space-y-4">
        {dayGroups.map((group) => {
          const isOpen = openGroups.includes(group.key);
          return (
            <div
              key={group.key}
              className="bg-brand-white border border-brand-sage rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left bg-brand-ivory/50 hover:bg-brand-ivory transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-brand-forest">
                    {group.title}
                  </span>
                  <span className="text-xs text-brand-charcoal/65">
                    {group.slots.length}{" "}
                    {group.slots.length === 1 ? "Session" : "Sessions"}
                  </span>
                </div>

                <FiChevronDown
                  className={`w-5 h-5 text-brand-charcoal/60 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="divide-y divide-brand-sage/80">
                  {group.slots.map((slot) => {
                    const slotLabel =
                      cleanText(slot.timeSlot) ||
                      (slot.hour != null ? `Hour ${slot.hour}` : null) ||
                      cleanText(slot.duration);
                    const modeLabel = formatTrainingMode(slot.mode);
                    const title = cleanText(slot.title) || "Training Session";
                    const items = cleanArray(slot.activities || slot.topics);
                    const practicalOutput = cleanText(slot.practicalOutput);

                    return (
                      <div key={slot._fallbackId} className="p-5">
                        <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                          {slotLabel && (
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-forest">
                              <FiClock className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{slotLabel}</span>
                            </span>
                          )}
                          {modeLabel && (
                            <span className="px-2 py-0.5 rounded-md bg-brand-ivory border border-brand-sage text-[11px] font-semibold text-brand-charcoal/80">
                              {modeLabel}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-semibold text-brand-charcoal">
                          {title}
                        </h3>

                        {items.length > 0 && (
                          <ul className="mt-3 space-y-2.5">
                            {items.map((activity, idx) => (
                              <li
                                key={`${activity}-${idx}`}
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
                            <p className="text-xs sm:text-sm text-brand-charcoal/85">
                              <strong className="font-semibold text-brand-forest">
                                Practical Output:{" "}
                              </strong>
                              {practicalOutput}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
