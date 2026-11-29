"use client";
import { useEffect, type RefObject } from "react";

// One-shot scroll reveal without GSAP. Marks the element with
// data-revealed="true" as soon as any part of it is on screen. (An offset
// like the old ScrollTrigger "top 85%" could leave content near the bottom of
// a short page hidden forever, because the page can't scroll far enough.)
// The motion itself is CSS: see .reveal-* in
// globals.css. Content is only hidden when html.js-reveal is set (by the inline
// head script) and motion is allowed, so no-JS and reduced-motion visitors
// always see it.
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.dataset.revealed = "true";
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
