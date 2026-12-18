import Link from "next/link";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import { formatBatchDateRange } from "@/lib/utils/formatBatchDate";

export default function BatchCard({ batch }) {
  if (!batch) return null;

  const dateRange = formatBatchDateRange(batch.start_date, batch.end_date);
  const hasImage =
    typeof batch.title_image_url === "string" &&
    batch.title_image_url.trim().length > 0;
  const hasFormat =
    typeof batch.format === "string" && batch.format.trim().length > 0;
  const hasCourseType =
    typeof batch.course_type === "string" &&
    batch.course_type.trim().length > 0;

  return (
    <article className="group flex flex-col h-full bg-brand-white border border-brand-sage rounded-xl overflow-hidden shadow-xs hover:border-brand-forest/40 transition-colors duration-200">
      {/* 16:9 Image Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-brand-charcoal shrink-0">
        {hasImage ? (
          <img
            src={batch.title_image_url}
            alt={batch.batch_name || "Completed batch"}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-brand-charcoal">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-white/60">
              GIST
            </span>
          </div>
        )}

        {hasFormat && (
          <span className="absolute top-3 left-3 rounded-md bg-brand-charcoal/85 text-brand-white text-[11px] font-medium px-2.5 py-1">
            {batch.format}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        {hasCourseType && (
          <p className="text-xs font-medium text-brand-forest mb-1.5">
            {batch.course_type}
          </p>
        )}

        {batch.batch_name && (
          <h3 className="text-lg font-semibold text-brand-charcoal leading-snug line-clamp-2">
            {batch.batch_name}
          </h3>
        )}

        {dateRange && (
          <div className="mt-3 flex items-center gap-2 text-xs text-brand-charcoal/65">
            <FiCalendar className="w-3.5 h-3.5 text-brand-forest shrink-0" />
            <span>{dateRange}</span>
          </div>
        )}

        {/* Footer CTA */}
        <div className="mt-auto pt-4 border-t border-brand-sage/60">
          <Link
            href={`/completed-batches/${batch.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-forest hover:underline underline-offset-4"
          >
            <span>View Details</span>
            <FiArrowRight className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
