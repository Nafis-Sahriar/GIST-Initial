import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { getCompletedBatchBySlug } from "@/lib/api/ServerFetch";
import { formatBatchDateRange } from "@/lib/utils/formatBatchDate";
import BatchGallery from "@/components/batches/BatchGallery";
import ScrollReveal from "@/components/ui/ScrollReveal";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const batch = await getCompletedBatchBySlug(slug);

  return {
    title: batch?.batch_name ? `${batch.batch_name} | GIST` : "Batch Not Found | GIST",
  };
}

export default async function CompletedBatchDetailsPage({ params }) {
  const { slug } = await params;
  const batch = await getCompletedBatchBySlug(slug);

  if (!batch) {
    notFound();
  }

  const hasHeroImage =
    typeof batch.title_image_url === "string" &&
    batch.title_image_url.trim().length > 0;
  const dateRange = formatBatchDateRange(batch.start_date, batch.end_date);

  const metaItems = [
    typeof batch.course_type === "string" && batch.course_type.trim()
      ? { label: "Course", value: batch.course_type.trim() }
      : null,
    typeof batch.format === "string" && batch.format.trim()
      ? { label: "Format", value: batch.format.trim() }
      : null,
    typeof batch.location === "string" && batch.location.trim()
      ? { label: "Location", value: batch.location.trim() }
      : null,
    batch.total_graduates != null && batch.total_graduates !== ""
      ? { label: "Graduates", value: `${batch.total_graduates} Participants` }
      : null,
  ].filter(Boolean);

  const metaGridCols =
    metaItems.length === 1
      ? "grid-cols-1"
      : metaItems.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : metaItems.length === 3
          ? "grid-cols-1 sm:grid-cols-3"
          : "grid-cols-2 sm:grid-cols-4";

  const summaryText =
    typeof batch.summary === "string" && batch.summary.trim().length > 0
      ? batch.summary.trim()
      : null;

  const courseSlug =
    typeof batch.course_slug === "string" && batch.course_slug.trim().length > 0
      ? batch.course_slug.trim()
      : null;

  return (
    <div className="min-h-screen bg-white">
      {/* 1. Full-Screen Title Hero (Batch Name + Dates ONLY) */}
      <section className="relative w-full min-h-[100svh] flex items-end bg-brand-charcoal overflow-hidden">
        {hasHeroImage && (
          <img
            src={batch.title_image_url}
            alt={batch.batch_name || "Completed batch"}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

        <div className="relative z-10 w-[90%] max-w-7xl mx-auto pb-12 sm:pb-16 pt-32">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-4xl">
            {batch.batch_name}
          </h1>
          {dateRange && (
            <p className="text-base sm:text-lg text-white/85 font-medium mt-3">
              {dateRange}
            </p>
          )}
        </div>
      </section>

      {/* 2. Clean Overview & Metadata Band */}
      <ScrollReveal>
        <section className="py-16 bg-brand-white">
          <div className="w-[90%] max-w-7xl mx-auto">
            <Link
              href="/completed-batches"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-forest hover:text-brand-forest-dark hover:underline underline-offset-4 mb-10 transition-colors"
            >
              <FiArrowLeft className="w-4 h-4" />
              <span>Back to Completed Batches</span>
            </Link>

            {metaItems.length > 0 && (
              <div className="bg-brand-ivory border border-brand-sage rounded-xl p-6 mb-10">
                <dl className={`grid ${metaGridCols} gap-6`}>
                  {metaItems.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-charcoal/60 mb-1.5">
                        {item.label}
                      </dt>
                      <dd className="text-sm sm:text-base font-semibold text-brand-charcoal">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {summaryText && (
              <p className="text-base sm:text-lg text-brand-charcoal/80 leading-relaxed max-w-3xl">
                {summaryText}
              </p>
            )}
          </div>
        </section>
      </ScrollReveal>

      {/* 3. Conditional Photo Gallery */}
      <ScrollReveal>
        <BatchGallery
          images={batch.gallery_images}
          batchName={batch.batch_name}
        />
      </ScrollReveal>

      {/* 4. Restrained Footer CTA Strip */}
      <ScrollReveal>
        <section className="bg-brand-ivory border-t border-brand-sage py-14">
          <div className="w-[90%] max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-brand-charcoal tracking-tight">
              Interested in joining an upcoming cohort?
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/enroll"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-forest hover:bg-brand-forest-dark px-6 py-3 text-sm font-semibold text-brand-white transition-colors duration-200"
              >
                <span>Enroll Now</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>

              {courseSlug && (
                <Link
                  href={`/courses/${courseSlug}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-brand-sage bg-brand-white hover:bg-brand-ivory px-6 py-3 text-sm font-semibold text-brand-charcoal transition-colors duration-200"
                >
                  <span>Explore Program</span>
                </Link>
              )}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
