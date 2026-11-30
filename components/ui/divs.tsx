"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// "One studio, no hand-offs": real projects start scattered across the stage
// and settle into one neat stack as you scroll, many projects, one pair of hands.
//
// Positions live in CSS custom properties so the first paint (SSR) already
// shows the scattered state: nothing jumps when GSAP takes over. Phones get a
// tighter scatter (--k), and people who prefer reduced motion see the finished
// stack with no scroll animation (globals.css .studio-card rules).

type Card = {
  src: string;
  alt: string;
  label: string;
  phone?: boolean;
  scatter: [number, number, number]; // x px, y px, rotation deg (desktop)
  stack: [number, number, number];
};

const CARDS: Card[] = [
  { src: "/work/bravair.png", alt: "Bravair Logistics website", label: "Bravair", scatter: [-230, -125, -14], stack: [-44, -34, -5] },
  { src: "/work/school-manager.png", alt: "School Manager platform", label: "School Manager", scatter: [215, -140, 12], stack: [36, -22, 4] },
  { src: "/work/tanus-collection.webp", alt: "Tanus Collection storefront", label: "Tanus", scatter: [-250, 120, 10], stack: [-22, 4, -2] },
  { src: "/work/chekit.webp", alt: "ChekIt seller lookup", label: "ChekIt", scatter: [225, 110, -9], stack: [16, 26, 3] },
  { src: "/work/turf-gong/mobile.webp", alt: "Turf Gong on a phone", label: "Turf Gong", phone: true, scatter: [10, 175, 5], stack: [170, 30, 6] },
];

const POINTS = [
  "One person from first brief to launch",
  "Design and code in the same hands — nothing lost in translation",
  "Still here after launch",
];

interface Divisions {
  heading: string;
  children: ReactNode;
}

export default function Madividi({ heading, children }: Divisions) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const mm = gsap.matchMedia();

    const animate = (k: number) => {
      const cards = gsap.utils.toArray<HTMLElement>(".studio-card", stage);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 80%",
          end: "center 45%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      cards.forEach((card, i) => {
        const { scatter, stack } = CARDS[i];
        tl.fromTo(
          card,
          { xPercent: -50, yPercent: -50, x: scatter[0] * k, y: scatter[1] * k, rotation: scatter[2], scale: 0.92 },
          { x: stack[0] * k, y: stack[1] * k, rotation: stack[2], scale: 1, ease: "power2.inOut", duration: 1 },
          i * 0.06
        );
      });
    };

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => animate(1));
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => animate(0.45));

    return () => mm.revert();
  }, []);

  return (
    <div className="w-full px-4 lg:px-14 grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-12 lg:gap-16 items-center">
      {/* Text */}
      <div className="flex flex-col py-4 lg:py-16">
        <h2 className="headish text-4xl sm:text-5xl lg:text-6xl font-light leading-tight mb-8">{heading}</h2>
        <p className="text-lg lg:text-2xl lg:leading-snug">{children}</p>
        <ol className="mt-10 flex flex-col">
          {POINTS.map((p, i) => (
            <li key={p} className="flex gap-5 py-4 border-t border-foreground/10 last:border-b">
              <span aria-hidden className="text-xl leading-none opacity-30 w-8 flex-shrink-0" style={{ fontFamily: "borish" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-sm opacity-80 leading-snug lg:text-base">{p}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Stage: the cards' own column, so they never cover the text */}
      <div
        ref={stageRef}
        aria-label="Recent projects"
        role="group"
        className="relative h-[340px] sm:h-[420px] lg:h-[560px] [--k:0.45] lg:[--k:1]"
      >
        {CARDS.map((c) => (
          <figure
            key={c.src}
            className={`studio-card absolute left-1/2 top-1/2 m-0 overflow-hidden rounded-md bg-foreground/5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] will-change-transform ${
              c.phone ? "w-[84px] h-[182px] lg:w-[120px] lg:h-[260px] rounded-[14px]" : "w-[176px] h-[110px] lg:w-[260px] lg:h-[163px]"
            }`}
            style={
              {
                "--x": `${c.scatter[0]}px`,
                "--y": `${c.scatter[1]}px`,
                "--r": `${c.scatter[2]}deg`,
                "--sx": `${c.stack[0]}px`,
                "--sy": `${c.stack[1]}px`,
                "--sr": `${c.stack[2]}deg`,
              } as CSSProperties
            }
          >
            <Image
              src={c.src}
              alt={c.alt}
              fill
              sizes={c.phone ? "120px" : "260px"}
              className="object-cover object-top"
            />
            <figcaption className="absolute left-2 top-2 text-[9px] tracking-[0.18em] uppercase bg-white/90 text-[#171717] px-2 py-0.5 rounded-full lg:text-[10px]">
              {c.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
