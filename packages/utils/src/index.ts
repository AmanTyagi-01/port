/**
 * @portfolio-os/utils — pure functions shared across apps and packages.
 * No side effects. No Node-only or browser-only imports — everything
 * here must run in both environments so the frontend can use it for
 * client-side formatting and the backend can use it for data prep.
 */

/* ── Strings ──────────────────────────────────────────────────── */

/** Converts a title to a URL-safe slug. Matches the backend's logic. */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Truncates text to `maxLength` chars, appending "…" if cut. */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1).trimEnd() + "…";
}

/** Joins class names, filtering falsy values. */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/* ── Numbers ──────────────────────────────────────────────────── */

/** Formats large numbers compactly (1200 → "1.2K", 1000000 → "1M"). */
export function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

/** Clamps a number between min and max (inclusive). */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

/* ── Dates ─────────────────────────────────────────────────────── */

/** Formats a date string or Date as "Jan 2024". */
export function formatMonthYear(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

/** Returns a human-readable duration ("Jan 2022 – Present", "Mar 2023 – Jul 2023"). */
export function formatDateRange(
  startDate: string,
  endDate?: string | null,
  isCurrent = false
): string {
  const start = formatMonthYear(startDate);
  if (isCurrent || !endDate) return `${start} – Present`;
  return `${start} – ${formatMonthYear(endDate)}`;
}

/** Returns relative time ("2 days ago", "3 months ago"). */
export function timeAgo(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const diff = Date.now() - d.getTime();
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

/* ── Content ──────────────────────────────────────────────────── */

/**
 * Estimates reading time in minutes for a block of markdown/HTML text.
 * Uses 200 WPM (measured average for technical content).
 */
export function estimateReadTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/**
 * Strips HTML/Markdown syntax from content to produce a plain-text
 * excerpt for meta descriptions and search snippets.
 */
export function extractExcerpt(content: string, maxLength = 160): string {
  const stripped = content
    .replace(/<[^>]+>/g, " ")
    .replace(/#{1,6}\s/g, "")
    .replace(/[*_`~[\]()]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return truncate(stripped, maxLength);
}

/* ── Search ───────────────────────────────────────────────────── */

/**
 * Lightweight fuzzy match: returns true if every character in `query`
 * appears in `text` in order (case-insensitive). Sufficient for
 * command-palette filtering; replace with a proper fuzzy library
 * (e.g. fuse.js) for production full-text search across large datasets.
 */
export function fuzzyMatch(text: string, query: string): boolean {
  const t = text.toLowerCase();
  const q = query.toLowerCase();
  let ti = 0;
  for (let qi = 0; qi < q.length; qi++) {
    ti = t.indexOf(q[qi], ti);
    if (ti === -1) return false;
    ti++;
  }
  return true;
}

/* ── Objects ──────────────────────────────────────────────────── */

/** Returns a new object with undefined/null/empty-string values removed. */
export function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const result: Partial<T> = {};
  for (const key in obj) {
    const value = obj[key];
    if (value !== undefined && value !== null && value !== "") {
      result[key] = value;
    }
  }
  return result;
}

/** Deep equality check for plain objects (no cyclic refs). */
export function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (typeof a !== "object" || a === null || b === null) return false;
  const ka = Object.keys(a as object);
  const kb = Object.keys(b as object);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}
