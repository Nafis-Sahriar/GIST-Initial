const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function cleanText(value) {
  return typeof value === "string" && value.trim().length > 0
    ? value.trim()
    : null;
}

export function cleanArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.filter((item) => {
    if (typeof item === "string") return item.trim().length > 0;
    return item != null;
  });
}

export function formatCourseLevel(level) {
  const normalized = cleanText(level);
  if (!normalized) return null;

  const knownLevels = {
    intermediate_to_advanced: "Intermediate to Advanced",
    foundation_to_intermediate: "Foundation to Intermediate",
    beginner_to_intermediate: "Beginner to Intermediate",
    professional: "Professional",
    foundation: "Foundation",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };

  if (knownLevels[normalized.toLowerCase()]) {
    return knownLevels[normalized.toLowerCase()];
  }

  return normalized
    .split("_")
    .filter(Boolean)
    .map((word) =>
      word.toLowerCase() === "to"
        ? "to"
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
}

export function formatTrainingMode(mode) {
  const normalized = cleanText(mode);
  if (!normalized) return null;

  const map = {
    online: "Online",
    offline: "Offline",
    hybrid: "Hybrid",
  };

  return (
    map[normalized.toLowerCase()] ||
    normalized.charAt(0).toUpperCase() + normalized.slice(1)
  );
}

export function formatCurrency(pricing) {
  if (!pricing || pricing.amount == null || Number.isNaN(Number(pricing.amount))) {
    return null;
  }

  const amount = Number(pricing.amount);
  const currency = cleanText(pricing.currency)?.toUpperCase() || "BDT";
  const formatted = amount.toLocaleString("en-IN");

  if (currency === "BDT") {
    return `৳${formatted}`;
  }
  return `${currency} ${formatted}`;
}

export function formatTimeRange(startTime, endTime) {
  const formatSingle = (timeStr) => {
    const cleaned = cleanText(timeStr);
    if (!cleaned) return null;
    const match = cleaned.match(/^(\d{1,2}):(\d{2})$/);
    if (!match) return cleaned;
    const hour24 = Number(match[1]);
    const minutes = match[2];
    if (Number.isNaN(hour24) || hour24 < 0 || hour24 > 23) return cleaned;
    const suffix = hour24 >= 12 ? "PM" : "AM";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    return `${hour12}:${minutes} ${suffix}`;
  };

  const start = formatSingle(startTime);
  const end = formatSingle(endTime);

  if (start && end) return `${start} – ${end}`;
  return start || end || null;
}

export function formatDate(isoDate) {
  const trimmed = cleanText(isoDate);
  if (!trimmed) return null;

  const isoDateOnly = /^\d{4}-\d{2}-\d{2}$/;
  const parsed = isoDateOnly.test(trimmed)
    ? new Date(`${trimmed}T12:00:00Z`)
    : new Date(trimmed);

  if (Number.isNaN(parsed.getTime())) return null;
  return dateFormatter.format(parsed);
}

export function formatSeatsRemaining(capacity) {
  if (!capacity) return null;

  const hasMax =
    capacity.maximum != null && !Number.isNaN(Number(capacity.maximum));
  const hasMin =
    capacity.minimum != null && !Number.isNaN(Number(capacity.minimum));

  if (capacity.status === "proposed" && hasMin && hasMax) {
    return `${capacity.minimum}–${capacity.maximum} seats (Proposed)`;
  }

  if (!hasMax) return null;

  const max = Number(capacity.maximum);
  const enrolled =
    capacity.enrolled != null && !Number.isNaN(Number(capacity.enrolled))
      ? Number(capacity.enrolled)
      : 0;
  const remaining = Math.max(0, max - enrolled);

  if (remaining === 0) return "Batch Full";
  if (remaining === 1) return "1 seat available";
  return `${remaining} seats available`;
}

export function deriveEnrollmentStatus(batches) {
  if (!Array.isArray(batches) || batches.length === 0) return null;

  if (batches.some((b) => b?.registration?.status === "open")) {
    return "open";
  }
  if (batches.some((b) => b?.status === "upcoming")) {
    return "upcoming";
  }
  if (batches.some((b) => b?.status === "unannounced" || b?.registration?.status === "not_open")) {
    return "unannounced";
  }
  if (batches.every((b) => b?.registration?.status === "closed" || b?.status === "completed")) {
    return "closed";
  }

  return null;
}

export function getEnrollmentStatusMeta(status) {
  switch (status) {
    case "open":
      return {
        key: "open",
        label: "Registration Open",
        heroBadgeClass: "bg-brand-forest text-brand-white border border-brand-white/20",
        cardBadgeClass: "bg-brand-forest text-brand-white",
      };
    case "upcoming":
      return {
        key: "upcoming",
        label: "Upcoming",
        heroBadgeClass: "bg-brand-white/15 text-brand-white border border-brand-white/25",
        cardBadgeClass: "bg-brand-sage text-brand-forest",
      };
    case "unannounced":
    case "not_open":
      return {
        key: "unannounced",
        label: "Schedule Coming Soon",
        heroBadgeClass: "bg-brand-white/15 text-brand-white border border-brand-gold/60",
        cardBadgeClass: "bg-brand-ivory text-brand-charcoal border border-brand-gold/70",
      };
    case "closed":
      return {
        key: "closed",
        label: "Registration Closed",
        heroBadgeClass: "bg-brand-white/10 text-brand-white/80 border border-brand-white/20",
        cardBadgeClass: "bg-brand-charcoal/10 text-brand-charcoal/70",
      };
    default:
      return null;
  }
}

export function getCurriculumUrl(course) {
  if (!course || typeof course !== "object") return null;
  return (
    cleanText(course?.media?.curriculumUrl) ||
    cleanText(course?.media?.curriculumPdf) ||
    cleanText(course?.curriculumUrl) ||
    null
  );
}

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "youtu.be",
  "www.youtu.be",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeEmbedUrl(url) {
  const cleaned = cleanText(url);
  if (!cleaned) return null;

  let parsed;
  try {
    parsed = new URL(cleaned);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) {
    return null;
  }

  let videoId = null;
  const pathParts = parsed.pathname.split("/").filter(Boolean);

  if (host === "youtu.be" || host === "www.youtu.be") {
    videoId = pathParts[0] || null;
  } else if (
    pathParts[0] === "embed" ||
    pathParts[0] === "shorts" ||
    pathParts[0] === "live" ||
    pathParts[0] === "v"
  ) {
    videoId = pathParts[1] || null;
  } else {
    videoId = parsed.searchParams.get("v");
  }

  if (!videoId || !YOUTUBE_ID_REGEX.test(videoId)) {
    return null;
  }

  return `https://www.youtube.com/embed/${videoId}`;
}

export function getCourseVideoEmbedUrl(course) {
  if (!course || typeof course !== "object") return null;
  const rawUrl =
    course?.media?.videoUrl || course?.media?.video || course?.videoUrl || null;
  return getYouTubeEmbedUrl(rawUrl);
}

export function selectPrimaryBatch(batches) {
  if (!Array.isArray(batches) || batches.length === 0) return null;

  return (
    batches.find((b) => b?.registration?.status === "open") ||
    batches.find((b) => b?.status === "upcoming") ||
    batches[0] ||
    null
  );
}

export function enrichCourse(course, catalog) {
  if (!course || typeof course !== "object") return null;

  const categories = Array.isArray(catalog?.categories) ? catalog.categories : [];
  const instructorsList = Array.isArray(catalog?.instructors) ? catalog.instructors : [];
  const organizationsList = Array.isArray(catalog?.organizations)
    ? catalog.organizations
    : [];
  const allBatches = Array.isArray(catalog?.courseBatches)
    ? catalog.courseBatches
    : [];

  const category =
    categories.find((c) => c?.id === course?.basicInfo?.categoryId) || null;

  const assignments = Array.isArray(course?.instructorAssignments)
    ? [...course.instructorAssignments].sort(
        (a, b) => (a?.order ?? 999) - (b?.order ?? 999)
      )
    : [];

  // Safely resolve only instructors that exist in catalog.instructors
  const instructors = assignments
    .map((assignment) => {
      const record = instructorsList.find(
        (inst) => inst?.id === assignment?.instructorId
      );
      if (!record) return null;
      return {
        ...record,
        assignmentRole: cleanText(assignment?.role),
        assignmentOrder: assignment?.order ?? null,
      };
    })
    .filter(Boolean);

  const orgIds = Array.isArray(course?.organizationIds)
    ? course.organizationIds
    : [];

  const organizations = orgIds
    .map((orgId) => organizationsList.find((org) => org?.id === orgId) || null)
    .filter(Boolean);

  const batches = allBatches.filter((batch) => batch?.courseId === course.id);
  const primaryBatch = selectPrimaryBatch(batches);
  const enrollmentStatus = deriveEnrollmentStatus(batches);

  const isFlagship = Boolean(
    course?.basicInfo?.isFlagship ?? course?.isFlagship ?? false
  );

  return {
    ...course,
    category,
    instructors,
    organizations,
    batches,
    primaryBatch,
    enrollmentStatus,
    isFlagship,
    curriculumUrl: getCurriculumUrl(course),
    videoEmbedUrl: getCourseVideoEmbedUrl(course),
  };
}

export function enrichCatalogCourses(catalog, { includeDrafts = true } = {}) {
  const rawCourses = Array.isArray(catalog?.courses) ? catalog.courses : [];
  return rawCourses
    .filter((course) => {
      if (!course) return false;
      if (includeDrafts) return true;
      return course?.publication?.isPublished === true;
    })
    .map((course) => enrichCourse(course, catalog))
    .filter(Boolean);
}

export function getCourseFilterCategories(catalog, courses) {
  const rawCategories = Array.isArray(catalog?.categories)
    ? catalog.categories
    : [];
  if (rawCategories.length > 0) return rawCategories;

  const seen = new Set();
  const derived = [];
  for (const course of courses || []) {
    if (course?.category && !seen.has(course.category.id)) {
      seen.add(course.category.id);
      derived.push(course.category);
    }
  }
  return derived;
}
