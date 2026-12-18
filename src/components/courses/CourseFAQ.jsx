"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { cleanText } from "@/lib/utils/courseHelpers";

export default function CourseFAQ({ faqs = [] }) {
  const validFaqs = Array.isArray(faqs)
    ? faqs.filter((item) => cleanText(item?.question) && cleanText(item?.answer))
    : [];

  const [openIndex, setOpenIndex] = useState(0);

  if (validFaqs.length === 0) return null;

  return (
    <section
      id="faq"
      className="scroll-mt-40 w-full bg-brand-white border-t border-brand-sage py-14 sm:py-16"
    >
      <div className="w-[92%] max-w-4xl mx-auto">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Common Questions
          </span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
          Frequently Asked Questions
        </h2>

        <div className="mt-6 space-y-3">
          {validFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${faq.question}-${idx}`}
                className="bg-brand-ivory border border-brand-sage rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-sm sm:text-base font-semibold text-brand-charcoal">
                    {cleanText(faq.question)}
                  </span>
                  <FiChevronDown
                    className={`w-5 h-5 text-brand-forest shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-brand-charcoal/80 leading-relaxed border-t border-brand-sage/60 pt-3 bg-brand-white">
                    {cleanText(faq.answer)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
