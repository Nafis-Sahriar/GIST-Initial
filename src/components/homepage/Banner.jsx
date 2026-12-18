import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getAdmissionData } from "@/lib/api/ServerFetch";
import AdmissionCountdown from "./AdmissionCountDown";

const keyFigures = [
  { value: "14", label: "Day Flagship (Offline & Online)" },
  { value: "3", label: "Vendor Partners" },
  { value: "10K+", label: "Employer Network" },
  { value: "5,000+", label: "Target Grads" },
];

export default async function Banner() {
  let admissionData = null;

  try {
    admissionData = await getAdmissionData();
  } catch (error) {
    console.error("Failed to fetch admission deadline:", error);
  }

  const isAvailable = admissionData?.is_available ?? true;
  const targetDateStr =
    admissionData?.target_datetime || "2026-10-20T18:00:00+06:00";

  let batchNumber = "3rd";
  if (admissionData?.batch_label) {
    batchNumber = admissionData.batch_label.replace(/ Batch/i, "").trim();
  }

  return (
    <>
      {/* 1. Full-Viewport Bottom-Left Editorial Video Hero */}
      <section className="relative w-full min-h-[100svh] flex items-end overflow-hidden bg-brand-charcoal">
        {/* Background Video (kept commented out for easy restore) */}
        {/*
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        >
          <source src="/bannerVideo.mp4" type="video/mp4" />
        </video>
        */}

        {/* Background Hero Image */}
        <img
          src="/heroBanner.png"
          alt="Greenery Institute of Science & Technology"
          className="absolute inset-0 w-full h-full object-cover object-center z-0"
        />

        {/* Localized Directional Scrims (Keeps Upper & Right Video Clear) */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block bg-gradient-to-r from-black/55 via-black/15 to-transparent" />

        {/* Bottom-Anchored Content Row */}
        <div className="relative z-20 w-[92%] max-w-7xl mx-auto pt-32 pb-12 sm:pb-16 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          {/* Left Column */}
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-white/90">
                BE SKILLED · GET HIRED · BUILD THE FUTURE
              </p>
            </div>

            <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-white leading-[1.08] tracking-tight drop-shadow-sm">
              Greenery Institute of Science & Technology
            </h1>

            <p className="mt-4 text-base sm:text-lg text-brand-white/85 leading-relaxed max-w-xl">
              Greenery Institute of Science and Technology is Bangladesh&apos;s
              first Science & Technology Institute dedicated to Solar PV and EV
              Charging Technology, powered by Greenery Energy Solution.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/flagship-program"
                className="inline-flex items-center gap-2 bg-brand-forest hover:bg-brand-forest-dark text-brand-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <span>Enroll in 14-Day Program</span>
                <FiArrowRight className="w-4 h-4 shrink-0" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 border border-brand-white/60 bg-black/20 hover:bg-brand-white hover:text-brand-charcoal text-brand-white text-sm sm:text-base font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                Explore Courses
              </Link>
            </div>
          </div>

          {/* Right Column — Conditional Live Admission Countdown */}
          {isAvailable && (
            <div className="w-full sm:w-auto lg:max-w-sm shrink-0">
              <AdmissionCountdown
                targetDateStr={targetDateStr}
                batchNumber={batchNumber}
              />
            </div>
          )}
        </div>
      </section>

      {/* 2. Flush White Institutional Figures Strip */}
      <section className="w-full bg-brand-white border-b border-brand-sage">
        <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-brand-sage">
          {keyFigures.map((item) => (
            <div
              key={item.label}
              className="py-6 sm:py-8 px-4 sm:px-6 lg:first:pl-0 lg:last:pr-0 odd:border-r odd:border-brand-sage lg:odd:border-r-0"
            >
              <p className="text-2xl sm:text-3xl font-bold text-brand-forest tracking-tight">
                {item.value}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand-charcoal/65">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
