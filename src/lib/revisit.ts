/**
 * Pure logic behind the home page's two "come back" blocks: 比特幣史上的今天
 * (OnThisDay) and the 「新」 badges on recently rewritten pages
 * (SinceLastVisit). Kept free of DOM and storage so vitest can cover it.
 */

/** A milestone reduced to what the home page block shows. */
export interface DayItem {
  /** milestone id; /timeline/ anchors each card as #m-<id> */
  id?: string;
  /** "YYYY-MM-DD" */
  date: string;
  title: string;
  /** first external source, if the milestone has one */
  source?: { label: string; url: string };
}

export type DayPick =
  | { kind: 'today'; md: string; days: 0; items: DayItem[] }
  | { kind: 'upcoming'; md: string; days: number; items: DayItem[] }
  | { kind: 'none'; md: ''; days: -1; items: [] };

/**
 * Milestones whose day is a placeholder: the description says the date is
 * only known to the month or year (此處日期以月計 / 以年計) or that the exact day
 * is unconfirmed. Showing them as "on this day" would invent an anniversary.
 */
export function isDayPrecise(description: string): boolean {
  return !/以[月年]計|確切日期未/.test(description);
}

const dayNumber = (y: number, m: number, d: number) => Date.UTC(y, m - 1, d) / 86_400_000;

/** Days from (y, m, d) to the next month-day `md`, counting today as 0. */
function daysUntil(md: string, y: number, m: number, d: number): number {
  const [mm, dd] = md.split('-').map(Number);
  const today = dayNumber(y, m, d);
  // Feb 29 exists only in leap years; look ahead until a year has it.
  for (let year = y; year <= y + 8; year++) {
    const check = new Date(Date.UTC(year, mm - 1, dd));
    if (check.getUTCMonth() !== mm - 1) continue; // 02-29 rolled over to 03-01
    const diff = dayNumber(year, mm, dd) - today;
    if (diff >= 0) return diff;
  }
  return Infinity;
}

/**
 * Milestones on today's month-day; otherwise those on the nearest upcoming
 * month-day within `windowDays`. `today` is the visitor's local calendar
 * date as numbers (month 1–12), never a parsed "YYYY-MM-DD" string, which
 * JavaScript reads as UTC.
 */
export function pickOnThisDay(
  items: DayItem[],
  today: { year: number; month: number; day: number },
  windowDays = 30
): DayPick {
  let best = Infinity;
  let md = '';
  for (const it of items) {
    const n = daysUntil(it.date.slice(5), today.year, today.month, today.day);
    if (n < best) {
      best = n;
      md = it.date.slice(5);
    }
  }
  if (best > windowDays) return { kind: 'none', md: '', days: -1, items: [] };
  const hits = items
    .filter((it) => it.date.slice(5) === md)
    .sort((a, b) => a.date.localeCompare(b.date));
  return best === 0
    ? { kind: 'today', md, days: 0, items: hits }
    : { kind: 'upcoming', md, days: best, items: hits };
}

export interface Anniversary {
  item: DayItem;
  /** days from today, 0 = today */
  days: number;
  /** the year in which this anniversary next falls */
  year: number;
}

/**
 * The next `count` anniversaries counting today, nearest first (same day:
 * oldest event first). The home page shows three, so a day with one event
 * is filled with the ones that follow instead of leaving empty slots.
 */
export function nextAnniversaries(
  items: DayItem[],
  today: { year: number; month: number; day: number },
  count = 3
): Anniversary[] {
  return items
    .map((item) => {
      const days = daysUntil(item.date.slice(5), today.year, today.month, today.day);
      const at = new Date(Date.UTC(today.year, today.month - 1, today.day + days));
      return { item, days, year: at.getUTCFullYear() };
    })
    .filter((a) => Number.isFinite(a.days))
    .sort((a, b) => a.days - b.days || a.item.date.localeCompare(b.item.date))
    .slice(0, count);
}

/** What SinceLastVisit keeps in localStorage. */
export interface VisitState {
  /** newest page update the visitor had already been shown when this visit began (ms) */
  base: number | null;
  /** newest page update shown so far in the current visit (ms) */
  top: number;
  /** last time the home page was opened (ms) */
  at: number;
}

/**
 * Advance the stored state for a home page view. A visit ends after `idleMs`
 * without opening the home page; within one visit the baseline stays put, so
 * reloading or coming back to the page keeps the badges. The baseline is the
 * newest update time the visitor was shown, not the wall clock, so a page
 * committed before a visit but deployed after it still counts as new.
 * Badge an item when its update time is greater than the returned `base`;
 * `base` is null for a first-time visitor.
 */
export function nextVisit(
  prev: VisitState | null,
  newest: number,
  now: number,
  idleMs = 30 * 60_000
): VisitState {
  if (!prev) return { base: null, top: newest, at: now };
  const newVisit = now - prev.at > idleMs;
  return {
    base: newVisit ? prev.top : prev.base,
    top: newVisit ? newest : Math.max(prev.top, newest),
    at: now,
  };
}

/** Parse what localStorage holds; anything malformed counts as no record. */
export function parseVisit(raw: string | null): VisitState | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<VisitState>;
    if (typeof v.top !== 'number' || typeof v.at !== 'number') return null;
    return { base: typeof v.base === 'number' ? v.base : null, top: v.top, at: v.at };
  } catch {
    return null;
  }
}
