"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

export default function FaqDropdowns({ faqs }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={faq.id || idx}
            className={`bg-brand-white transition-colors duration-200 rounded-xl overflow-hidden border ${
              isOpen ? "border-brand-forest shadow-xs" : "border-brand-sage hover:border-brand-forest/40"
            }`}
          >
            <button
              onClick={() => toggleItem(idx)}
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="text-sm sm:text-base font-semibold text-brand-charcoal pr-4">
                {faq.question}
              </span>
              <div
                className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-colors duration-200 ${
                  isOpen ? "bg-brand-forest text-brand-white" : "bg-brand-ivory text-brand-forest border border-brand-sage"
                }`}
              >
                <FiChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
                />
              </div>
            </button>

            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-base text-brand-charcoal/75 leading-relaxed font-normal px-5 sm:px-6 pb-5 sm:pb-6">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
