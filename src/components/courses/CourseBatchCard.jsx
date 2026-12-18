import Link from "next/link";
import {
  FiArrowRight,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiUsers,
} from "react-icons/fi";
import {
  cleanArray,
  cleanText,
  formatCurrency,
  formatDate,
  formatSeatsRemaining,
  formatTimeRange,
  formatTrainingMode,
  getEnrollmentStatusMeta,
} from "@/lib/utils/courseHelpers";

export default function CourseBatchCard({ batch, courseSlug }) {
  if (!batch) return null;

  const batchName = cleanText(batch.name) || "Upcoming Batch";
  const regStatus = cleanText(batch.registration?.status);
  const batchStatus = cleanText(batch.status);
  const statusMeta = getEnrollmentStatusMeta(regStatus || batchStatus);

  const fee = formatCurrency(batch.pricing);
  const pricingStatus = cleanText(batch.pricing?.status);
  const feeFallback =
    pricingStatus === "pending"
      ? "Fee Pending Announcement"
      : "Contact Admissions for Fee";

  const startDate = formatDate(batch.schedule?.startsAt);
  const endDate = formatDate(batch.schedule?.endsAt);
  const regDeadline = formatDate(batch.registration?.deadline);
  const regStarts = formatDate(batch.registration?.startsAt);
  const daysOfWeek = cleanArray(batch.schedule?.daysOfWeek).join(", ");
  const timeRange = formatTimeRange(
    batch.schedule?.startTime,
    batch.schedule?.endTime
  );

  const locationType = formatTrainingMode(batch.location?.type);
  const addressParts = [
    cleanText(batch.location?.address),
    cleanText(batch.location?.city),
    cleanText(batch.location?.country),
  ].filter(Boolean);
  const locationText = addressParts.join(", ");

  const seatsText = formatSeatsRemaining(batch.capacity);
  const isOpen = regStatus === "open";
  const isClosed = regStatus === "closed" || batchStatus === "completed";

  return (
    <article className="bg-brand-white border border-brand-sage rounded-2xl p-6 flex flex-col justify-between gap-6">
      <div>
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-brand-sage">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-brand-charcoal">
              {batchName}
            </h3>
            {locationType && (
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-forest">
                {locationType} Format
              </p>
            )}
          </div>

          {statusMeta && (
            <span
              className={`px-3 py-1 rounded-md text-xs font-semibold ${statusMeta.cardBadgeClass}`}
            >
              {statusMeta.label}
            </span>
          )}
        </div>

        {/* Fee Line */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-charcoal/60">
            Programme Fee
          </p>
          {fee ? (
            <p className="mt-1 text-2xl font-bold text-brand-charcoal">{fee}</p>
          ) : (
            <p className="mt-1 text-sm font-medium text-brand-charcoal/75">
              {feeFallback}
            </p>
          )}
        </div>

        {/* Schedule & Location Facts */}
        <dl className="mt-5 space-y-3 text-sm text-brand-charcoal/80">
          <div className="flex items-start gap-2.5">
            <FiCalendar
              className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div>
              <dt className="sr-only">Start date</dt>
              <dd>
                {startDate ? (
                  <span>
                    Starts <strong className="font-semibold text-brand-charcoal">{startDate}</strong>
                    {endDate ? ` – ${endDate}` : ""}
                  </span>
                ) : (
                  <span className="text-brand-charcoal/70">
                    Schedule to be announced
                  </span>
                )}
              </dd>
            </div>
          </div>

          {(daysOfWeek || timeRange) && (
            <div className="flex items-start gap-2.5">
              <FiClock
                className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Session timing</dt>
                <dd>
                  {[daysOfWeek, timeRange].filter(Boolean).join(" · ")}
                </dd>
              </div>
            </div>
          )}

          {locationText && (
            <div className="flex items-start gap-2.5">
              <FiMapPin
                className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Location</dt>
                <dd>{locationText}</dd>
              </div>
            </div>
          )}

          {seatsText && (
            <div className="flex items-start gap-2.5">
              <FiUsers
                className="w-4 h-4 text-brand-forest mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">Capacity</dt>
                <dd className="font-medium text-brand-charcoal">{seatsText}</dd>
              </div>
            </div>
          )}

          {(regStarts || regDeadline) && (
            <div className="pt-2 border-t border-brand-sage/60 text-xs text-brand-charcoal/65 space-y-1">
              {regStarts && <p>Registration opens: {regStarts}</p>}
              {regDeadline && <p>Application deadline: {regDeadline}</p>}
            </div>
          )}
        </dl>
      </div>

      {/* Action */}
      <div>
        {isOpen ? (
          <Link
            href={
              courseSlug
                ? `/enroll?course=${encodeURIComponent(courseSlug)}&batch=${encodeURIComponent(batch.id || "")}`
                : "/enroll"
            }
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-brand-forest hover:bg-brand-forest-dark text-brand-white transition-colors"
          >
            <span>Enroll in This Batch</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        ) : isClosed ? (
          <div className="w-full text-center px-4 py-2.5 text-xs font-semibold rounded-lg bg-brand-ivory border border-brand-sage text-brand-charcoal/65">
            Applications Closed for This Batch
          </div>
        ) : (
          <Link
            href={
              courseSlug
                ? `/enroll?course=${encodeURIComponent(courseSlug)}`
                : "/enroll"
            }
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-brand-forest text-brand-forest hover:bg-brand-ivory transition-colors"
          >
            <span>Register Interest / Get Notified</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </article>
  );
}
