"use client";
import { useEffect, useState } from "react";
import {
  STUDIO_TZ,
  formatTime,
  overlapWith,
  zoneCity,
  type Overlap,
} from "@/lib/timezones";

// Tells an overseas visitor, from their own time zone, how much of their
// working day the studio shares. Computed in the browser so every visitor gets
// an honest answer (and daylight saving is handled), never a blanket claim.

interface State {
  tz: string;
  local: string;
  nairobi: string;
  overlap: Overlap;
}

function read(): State {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || STUDIO_TZ;
  const now = new Date();
  return { tz, local: formatTime(tz, now), nairobi: formatTime(STUDIO_TZ, now), overlap: overlapWith(tz, now) };
}

function summary({ overlap }: State) {
  if (overlap.diffHours === 0) return "You're on Nairobi time — we share your whole working day.";
  if (overlap.hours >= 8) return `We share your whole working day (${overlap.window} your time).`;
  if (overlap.hours > 0) {
    const h = overlap.hours === 1 ? "1 working hour" : `${overlap.hours} working hours`;
    return `We share ${h} with you each weekday (${overlap.window} your time).`;
  }
  return overlap.diffHours < 0
    ? "Our days don't overlap, so we book calls in your early morning and reply overnight — you wake up to progress."
    : "Our days don't overlap, so we book calls in your late afternoon and reply while you sleep.";
}

export default function TimezoneOverlap({ className = "" }: { className?: string }) {
  const [state, setState] = useState<State | null>(null);

  useEffect(() => {
    setState(read());
    const id = setInterval(() => setState(read()), 30_000);
    return () => clearInterval(id);
  }, []);

  // Server render: a true, visitor-neutral version, so real text paints
  // immediately (good for LCP) and nothing shifts when it personalises.
  if (!state) {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <p className="text-xs tracking-[0.18em] uppercase lg:text-sm">Nairobi · UTC+3, all year</p>
        <p className="text-sm opacity-70 leading-snug max-w-md lg:text-base">
          We work with teams across time zones and plan calls around yours.
        </p>
      </div>
    );
  }

  const same = state.overlap.diffHours === 0;

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <p className="text-xs tracking-[0.18em] uppercase flex flex-wrap items-center gap-x-3 gap-y-1 lg:text-sm">
        {!same && (
          <>
            <span>
              {zoneCity(state.tz)} <span className="tabular-nums">{state.local}</span>
            </span>
            <span aria-hidden className="opacity-60">
              ·
            </span>
          </>
        )}
        <span>
          Nairobi <span className="tabular-nums">{state.nairobi}</span>
        </span>
      </p>
      <p className="text-sm opacity-70 leading-snug max-w-md lg:text-base">{summary(state)}</p>
    </div>
  );
}
