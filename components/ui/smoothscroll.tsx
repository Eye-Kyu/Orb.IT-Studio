"use client";
import { ReactLenis } from "lenis/react";
import { ReactNode, useEffect, useState } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

// Smooth (Lenis) scrolling for mouse and trackpad users only. Touch screens
// already scroll smoothly and natively, and people who've asked for less
// motion get native scrolling too.
//
// No GSAP here: Lenis scrolls the real window, so pages that use
// ScrollTrigger still receive normal scroll events, and pages that don't
// use GSAP no longer load it.
function SmoothScroll({ children }: SmoothScrollProps) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.2 }}>
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
