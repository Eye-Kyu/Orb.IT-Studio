// Working-hours overlap between the studio (Nairobi, UTC+3, no daylight
// saving) and a visitor's own time zone. Used to tell overseas visitors,
// honestly, how much of their working day we share.

export const STUDIO_TZ = "Africa/Nairobi";
export const STUDIO_OPEN = 8; // 08:00 Nairobi
export const STUDIO_CLOSE = 18; // 18:00 Nairobi
const VISITOR_OPEN = 9; // assume a 09:00–17:00 working day for the visitor
const VISITOR_CLOSE = 17;

/** Minutes east of UTC for `timeZone` at `date` (handles daylight saving). */
export function tzOffsetMinutes(timeZone: string, date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"));
  return Math.round((asUtc - date.getTime()) / 60000);
}

export function formatTime(timeZone: string, date = new Date()) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

/** A readable city name from an IANA zone, e.g. "America/New_York" → "New York". */
export function zoneCity(timeZone: string) {
  return (timeZone.split("/").pop() ?? timeZone).replace(/_/g, " ");
}

export interface Overlap {
  /** Shared working hours on a weekday (0 if none). */
  hours: number;
  /** The shared window in the visitor's local time, e.g. "09:00–15:00". */
  window: string | null;
  /** Hours the visitor is ahead (+) or behind (−) Nairobi. */
  diffHours: number;
}

const hhmm = (m: number) =>
  `${String(Math.floor((((m % 1440) + 1440) % 1440) / 60)).padStart(2, "0")}:${String(((m % 60) + 60) % 60).padStart(2, "0")}`;

export function overlapWith(visitorTz: string, date = new Date()): Overlap {
  const diff = tzOffsetMinutes(visitorTz, date) - tzOffsetMinutes(STUDIO_TZ, date);
  // Studio hours expressed in the visitor's local minutes-of-day.
  const studioStart = STUDIO_OPEN * 60 + diff;
  const studioEnd = STUDIO_CLOSE * 60 + diff;
  const start = Math.max(studioStart, VISITOR_OPEN * 60);
  const end = Math.min(studioEnd, VISITOR_CLOSE * 60);
  const minutes = Math.max(0, end - start);
  return {
    hours: Math.round((minutes / 60) * 2) / 2,
    window: minutes > 0 ? `${hhmm(start)}–${hhmm(end)}` : null,
    diffHours: diff / 60,
  };
}
