const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Kolkata",
});

export function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : dateFormatter.format(date);
}

export function formatEditionDate(value = new Date()) {
  return longDateFormatter.format(value).toUpperCase();
}

export function estimateReadingTime(content) {
  const text = String(content || "").replace(/<[^>]*>/g, " ").trim();
  const words = text ? text.split(/\s+/).length : 0;
  return Math.max(1, Math.ceil(words / 200));
}

export function readTimeLabel(blog) {
  const minutes = Number(blog?.readingTime) || (blog?.content ? estimateReadingTime(blog.content) : 0);
  return minutes ? `${minutes} min read` : "";
}

/** "Dec 24, 2026 · 5 min read" — skips missing parts. */
export function metaLine(blog, { date = true } = {}) {
  return [date ? formatDate(blog?.createdAt) : "", readTimeLabel(blog)].filter(Boolean).join(" · ");
}

export function articleHref(blog) {
  return `/Blog/${encodeURIComponent(blog.slug)}`;
}

/** Text colour for a category eyebrow, following the design: cricket green, football blue, badminton rust. */
export function categoryTone(category) {
  const name = String(category || "").toLowerCase();
  if (name.includes("football") || name.includes("news")) return "text-primary";
  if (name.includes("badminton") || name.includes("opinion")) return "text-tertiary";
  return "text-secondary";
}

export function categoryLabel(blog) {
  return [blog?.category, blog?.subcategory].filter(Boolean).join(" · ").toUpperCase();
}

export function initials(name) {
  return String(name || "SJ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}
