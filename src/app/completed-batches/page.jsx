import Link from "next/link";
import { FiAlertCircle, FiArrowRight } from "react-icons/fi";
import { getCompletedBatches } from "@/lib/api/ServerFetch";
import CompletedBatchesArchive from "@/components/batches/CompletedBatchesArchive";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata = {
  title: "Completed Batches | GIST",
  description:
    "Explore completed training cohorts and hands-on batches delivered by Greenery Institute of Science & Technology.",
};

export default async function CompletedBatchesPage() {
  let batches = [];

  try {
    batches = await getCompletedBatches();
  } catch (error) {
    console.error("Failed to fetch completed batches:", error);
  }

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Editorial Page Header */}
      <section className="bg-brand-ivory pt-32 pb-12 border-b border-brand-sage">
        <div className="w-[90%] max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-forest mb-4">
              ACADEMIC ARCHIVE
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-brand-charcoal leading-[1.15] tracking-tight mb-4">
              Completed Batches
            </h1>
            <p className="text-base sm:text-lg text-brand-charcoal/75 leading-relaxed font-normal">
              Browse completed cohorts and hands-on technical training batches delivered across our campuses and industrial facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Archive Grid Section */}
      <section className="py-16 bg-brand-white">
        <div className="w-[90%] max-w-7xl mx-auto">
          <ScrollReveal>
            {!batches || batches.length === 0 ? (
              <div className="bg-brand-ivory border border-brand-sage rounded-2xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
                <div className="w-14 h-14 mx-auto bg-brand-white rounded-xl border border-brand-sage flex items-center justify-center mb-6">
                  <FiAlertCircle className="w-6 h-6 text-brand-forest" />
                </div>
                <h2 className="text-xl font-semibold text-brand-charcoal mb-3">
                  No Completed Batches Yet
                </h2>
                <p className="text-sm text-brand-charcoal/75 mb-8 max-w-md mx-auto">
                  Completed cohort records will appear here as batches conclude. Explore our current training programs in the meantime.
                </p>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-5 py-2.5 text-sm font-semibold text-brand-white transition-colors duration-200"
                >
                  <span>Explore Courses</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <CompletedBatchesArchive batches={batches} />
            )}
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
