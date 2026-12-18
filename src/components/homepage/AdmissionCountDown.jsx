"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FiClock, FiArrowRight, FiXCircle } from "react-icons/fi";

export default function AdmissionCountdown({ targetDateStr, batchNumber }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const targetDate = new Date(targetDateStr).getTime();

    const calculateTime = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      setIsExpired(false);
      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      };
    };

    setTimeout(() => {
      setTimeLeft(calculateTime());
    }, 0);

    const interval = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDateStr]);

  if (!timeLeft) {
    return (
      <div className="w-full max-w-4xl mx-auto h-16 bg-brand-charcoal/90 border border-brand-gold/35 rounded-xl animate-pulse"></div>
    );
  }

  const formattedDate = new Date(targetDateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (isExpired) {
    return (
      <div className="w-full max-w-4xl mx-auto bg-brand-charcoal/90 backdrop-blur-sm border border-brand-gold/35 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <div className="text-sm font-medium text-brand-white/85">
            Admission for <span className="text-brand-white font-semibold ml-1">{batchNumber} Batch</span> has closed.
          </div>
          <div className="text-[11px] font-semibold text-brand-white/60 mt-0.5 tracking-wider uppercase">
            Stay tuned for the next intake
          </div>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-white/10 border border-brand-white/15 text-brand-white/80 text-sm font-medium">
          <FiXCircle className="w-4 h-4" />
          <span>Deadline Passed</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-brand-charcoal/90 backdrop-blur-sm border border-brand-gold/35 rounded-xl p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
        <div className="text-sm font-medium text-brand-white/90">
          Admission is going on for <span className="text-brand-white font-semibold ml-1">{batchNumber} Batch</span>
        </div>
        <div className="text-[11px] font-semibold text-brand-white/65 mt-0.5 tracking-wider uppercase">
          Deadline: <span className="text-brand-white">{formattedDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <FiClock className="w-4 h-4 text-brand-white hidden sm:block" />
        <div className="flex items-center gap-1.5 text-brand-white font-mono text-sm">
          <span className="bg-brand-white/10 px-2 py-1 rounded-md">{String(timeLeft.days).padStart(2, "0")}d</span>
          <span className="text-brand-white/70">:</span>
          <span className="bg-brand-white/10 px-2 py-1 rounded-md">{String(timeLeft.hours).padStart(2, "0")}h</span>
          <span className="text-brand-white/70">:</span>
          <span className="bg-brand-white/10 px-2 py-1 rounded-md">{String(timeLeft.minutes).padStart(2, "0")}m</span>
          <span className="text-brand-white/70">:</span>
          <span className="bg-brand-white/10 px-2 py-1 rounded-md">{String(timeLeft.seconds).padStart(2, "0")}s</span>
        </div>
      </div>

      <Link
        href="/enroll"
        className="group inline-flex items-center justify-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors duration-200 shrink-0 w-full sm:w-auto"
      >
        <span>Enroll Now</span>
        <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
