import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { getCompletedBatches } from "@/lib/api/ServerFetch";
import CompletedBatchesSlider from "./CompletedBatchesSlider";

export default async function CompletedBatchesSection() {
  let batches = [];

  try {
    batches = await getCompletedBatches();
  } catch (error) {
    console.error("Failed to fetch completed batches:", error);
  }

  if (!batches || batches.length === 0) {
    return null;
  }

  return (
    <section className="py-20 bg-brand-white border-b border-brand-sage">
      <div className="w-[90%] max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-2">
              COMPLETED COHORTS
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-brand-charcoal tracking-tight">
              Completed Batches
            </h2>
          </div>

          <Link
            href="/completed-batches"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-forest-dark hover:underline underline-offset-4 transition-colors w-fit"
          >
            <span>View All Batches</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CompletedBatchesSlider batches={batches} />
      </div>
    </section>
  );
}
