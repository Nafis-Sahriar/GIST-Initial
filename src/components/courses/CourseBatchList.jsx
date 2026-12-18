import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import CourseBatchCard from "@/components/courses/CourseBatchCard";

export default function CourseBatchList({ batches = [], courseSlug }) {
  const validBatches = Array.isArray(batches) ? batches.filter(Boolean) : [];

  return (
    <section
      id="batches"
      className="scroll-mt-40 w-full bg-brand-ivory border-t border-brand-sage py-14 sm:py-16"
    >
      <div className="w-[92%] max-w-7xl mx-auto">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-[2px] bg-brand-gold shrink-0" />
          <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest">
            Batches &amp; Schedule
          </span>
        </div>

        <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-charcoal tracking-tight">
          Upcoming Batches &amp; Registration
        </h2>

        {validBatches.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {validBatches.map((batch) => (
              <CourseBatchCard
                key={batch.id || batch.name}
                batch={batch}
                courseSlug={courseSlug}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 bg-brand-white border border-brand-sage rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div>
              <h3 className="text-lg font-semibold text-brand-charcoal">
                New batch dates will be announced soon.
              </h3>
              <p className="mt-1.5 text-sm text-brand-charcoal/75 max-w-xl">
                Register your interest with our admissions office to receive
                priority notification when the next batch schedule is released.
              </p>
            </div>
            <Link
              href={
                courseSlug
                  ? `/enroll?course=${encodeURIComponent(courseSlug)}`
                  : "/enroll"
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors shrink-0"
            >
              <span>Inquire Now</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
