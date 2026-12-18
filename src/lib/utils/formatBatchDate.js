function parseValidDate(dateStr) {
  if (!dateStr || typeof dateStr !== "string") return null;
  const trimmed = dateStr.trim();
  if (!trimmed) return null;

  // Parse YYYY-MM-DD as UTC noon to avoid timezone date-shifting
  const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/;
  const parsed = isoDateOnly.test(trimmed)
    ? new Date(`${trimmed}T12:00:00Z`)
    : new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

const monthDayFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const fullDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatBatchDateRange(startDate, endDate) {
  const start = parseValidDate(startDate);
  const end = parseValidDate(endDate);

  if (start && end) {
    if (start.getUTCFullYear() === end.getUTCFullYear()) {
      return `${monthDayFormatter.format(start)} – ${fullDateFormatter.format(end)}`;
    }
    return `${fullDateFormatter.format(start)} – ${fullDateFormatter.format(end)}`;
  }

  if (start) {
    return `Started ${fullDateFormatter.format(start)}`;
  }

  if (end) {
    return `Completed ${fullDateFormatter.format(end)}`;
  }

  return null;
}
