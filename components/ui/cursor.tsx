"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Custom cursor: an exact dot plus a lagging ring that reacts to what's under
// it. While it's active, `html.custom-cursor` hides the native cursor on every
// element (see globals.css), so links and buttons never show the hand.
//
// Hover states:
//   links, buttons, [role=button], labels, selects → ring grows
//   .work-card or [data-cursor="view"]            → ring grows with "View"
//   external links (target=_blank)                 → ring grows with "Open ↗"
//   any element with data-cursor-label="…"         → that label
//   text inputs and textareas                      → ring shrinks to a caret
//
// Touch devices and prefers-reduced-motion keep the native cursor.

type Mode = "default" | "hover" | "label" | "text";

const INTERACTIVE = "a, button, [role='button'], label, select, summary, [data-cursor]";
const TEXT_INPUT =
  "input:not([type='checkbox']):not([type='radio']):not([type='submit']):not([type='button']), textarea, [contenteditable='true']";

function readTarget(el: Element | null): { mode: Mode; label: string } {
  if (!el) return { mode: "default", label: "" };
  if (el.closest(TEXT_INPUT)) return { mode: "text", label: "" };

  const custom = el.closest<HTMLElement>("[data-cursor-label]");
  if (custom?.dataset.cursorLabel) return { mode: "label", label: custom.dataset.cursorLabel };

  if (el.closest(".work-card, [data-cursor='view']")) return { mode: "label", label: "View" };

  const link = el.closest<HTMLAnchorElement>("a[target='_blank']");
  if (link) return { mode: "label", label: "Open ↗" };

  if (el.closest(INTERACTIVE)) return { mode: "hover", label: "" };
  return { mode: "default", label: "" };
}

const RING = 64; // px, rendered at full size and scaled down

// [scaleX, scaleY] of the ring for each mode. "text" becomes a caret bar.
const SCALE: Record<Mode, [number, number]> = {
  default: [28 / RING, 28 / RING],
  hover: [52 / RING, 52 / RING],
  label: [1, 1],
  text: [2 / RING, 22 / RING],
};

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [{ mode, label }, setTarget] = useState<{ mode: Mode; label: string }>({
    mode: "default",
    label: "",
  });

  // The dot tracks the pointer exactly; the ring follows on a spring.
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { mass: 0.3, stiffness: 260, damping: 24 });
  const ringY = useSpring(y, { mass: 0.3, stiffness: 260, damping: 24 });

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => setTarget(readTarget(e.target as Element));
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeaveWindow = () => setVisible(false);
    // Elements can disappear under a still pointer (route changes, closing a
    // dialog); re-read what's underneath after each navigation-sized change.
    const recheck = () => {
      const el = document.elementFromPoint(x.get(), y.get());
      setTarget(readTarget(el));
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    window.addEventListener("blur", onLeaveWindow);
    window.addEventListener("popstate", recheck);
    const observer = new MutationObserver(() => requestAnimationFrame(recheck));
    observer.observe(document.body, { childList: true });

    return () => {
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      window.removeEventListener("blur", onLeaveWindow);
      window.removeEventListener("popstate", recheck);
      observer.disconnect();
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const active = mode === "hover" || mode === "label";
  const press = pressed ? 0.82 : 1;
  const [sx, sy] = SCALE[mode];
  const border = mode === "text" ? 0 : 1 / sx; // keep a 1px line at any scale

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[10001]">
      {/* ring */}
      <motion.div
        className="cursor-ring fixed top-0 left-0 flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          width: RING,
          height: RING,
          marginLeft: -RING / 2,
          marginTop: -RING / 2,
          borderWidth: border,
          borderStyle: "solid",
          borderColor: active ? "#EAB308" : "hsl(var(--foreground) / 0.45)",
          backgroundColor:
            mode === "label"
              ? "#EAB308"
              : mode === "text"
                ? "hsl(var(--foreground))"
                : active
                  ? "rgba(234,179,8,0.12)"
                  : "transparent",
          borderRadius: mode === "text" ? 0 : 9999,
          transition: "background-color 0.2s ease, border-color 0.2s ease",
        }}
        initial={false}
        animate={{ scaleX: sx * press, scaleY: sy * press, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.6 }}
      >
        <span
          className="text-[10px] font-semibold tracking-[0.18em] uppercase text-black whitespace-nowrap"
          style={{ opacity: mode === "label" ? 1 : 0, transition: "opacity 0.15s ease 0.05s" }}
        >
          {label}
        </span>
      </motion.div>

      {/* dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-foreground"
        style={{
          x,
          y,
          marginLeft: -3,
          marginTop: -3,
          opacity: visible && mode !== "label" && mode !== "text" ? 1 : 0,
          transition: "opacity 0.15s ease",
        }}
      />
    </div>
  );
}
