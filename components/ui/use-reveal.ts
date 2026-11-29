"use client";
import { useEffect, type RefObject } from "react";

// One-shot scroll reveal without GSAP. Marks the element with
// data-revealed="true" once its top passes 85% of the viewport (like the old
// ScrollTrigger "top 85%"). The motion itself is CSS: see .reveal-* in
// globals.css. Content is only hidden when html.js-reveal is set (by the inline
// head script) and motion is allowed, so no-JS and reduced-motion visitors
// always see it.
export function useReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.revealed = "true";
        io.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
