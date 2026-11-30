"use client";
import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";
import { getCalApi } from "@calcom/embed-react";

// "Book a call" button.
//
// Set NEXT_PUBLIC_CAL_URL to a Cal.com event link, e.g.
// https://cal.com/studiomizani/intro (also works with a self-hosted Cal).
//   · Cal.com link → opens Cal's booking pop-up in the site's theme. The
//     ~100 KB embed script is only fetched when someone hovers or focuses the
//     button, so it costs nothing on page load. It's still a real link, so
//     middle-click / new tab / no-JS all go straight to the booking page.
//   · Any other scheduler (e.g. Calendly) → opens in a new tab.
//   · Not set → goes to the contact form with "I'd prefer a call" ticked.

const CAL_URL = process.env.NEXT_PUBLIC_CAL_URL?.trim() || "";
const NAMESPACE = "studio-call";

function parseCal(url: string) {
  try {
    const u = new URL(url);
    const link = u.pathname.replace(/^\/+|\/+$/g, "");
    if (!link) return null;
    const isCal = /(^|\.)cal\.com$/.test(u.hostname) || u.hostname.startsWith("cal.");
    return isCal ? { link, origin: u.hostname.endsWith("cal.com") ? undefined : u.origin } : null;
  } catch {
    return null;
  }
}

const cal = CAL_URL ? parseCal(CAL_URL) : null;

type Variant = "solid" | "outline";

const STYLES: Record<Variant, string> = {
  solid:
    "bg-[#EAB308] text-black hover:bg-yellow-400",
  outline:
    "border border-foreground/30 hover:border-[#EAB308] hover:text-[var(--accent-text)]",
};

export default function BookCall({
  children = "Book a 20-min call",
  variant = "solid",
  className = "",
}: {
  children?: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  const api = useRef<ReturnType<typeof getCalApi> | null>(null);

  const load = useCallback(() => {
    if (!cal) return null;
    api.current ??= getCalApi({ namespace: NAMESPACE }).then((c) => {
      c("ui", { hideEventTypeDetails: false, layout: "month_view" });
      return c;
    });
    return api.current;
  }, []);

  const onClick = useCallback(
    async (e: MouseEvent<HTMLAnchorElement>) => {
      if (!cal) return;
      // Let modified clicks open the booking page in a new tab as usual.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const c = await load();
      const theme = document.documentElement.classList.contains("dark") ? "dark" : "light";
      c?.("modal", {
        calLink: cal.link,
        ...(cal.origin ? { calOrigin: cal.origin } : {}),
        config: { theme, layout: "month_view" },
      });
    },
    [load]
  );

  const base = `inline-flex items-center gap-2 w-fit text-xs tracking-[0.22em] uppercase px-5 py-3 transition-colors lg:text-sm ${STYLES[variant]} ${className}`;

  if (!CAL_URL) {
    return (
      <a href="/contact?call=1#brief" className={base}>
        {children} <span aria-hidden>→</span>
      </a>
    );
  }

  return (
    <a
      href={CAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-label="Book"
      title={cal ? "Opens Cal.com to book a time" : undefined}
      onPointerEnter={load}
      onFocus={load}
      onClick={cal ? onClick : undefined}
      className={base}
    >
      {children} <span aria-hidden>↗</span>
    </a>
  );
}
