"use client";
import { useId, useState } from "react";
import Image from "next/image";

// Before / after comparison. A native range input drives it, so it works with
// a keyboard (arrow keys) and screen readers out of the box.
export default function BeforeAfter({
  before,
  after,
  caption,
  alt,
}: {
  before: string;
  after: string;
  caption: string;
  alt: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure className="flex flex-col gap-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-foreground/10 select-none">
        <Image src={after} alt={`${alt}, after`} fill sizes="(min-width: 1024px) 60vw, 92vw" className="object-cover object-top" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`${alt}, before`} fill sizes="(min-width: 1024px) 60vw, 92vw" className="object-cover object-top" />
        </div>
        <div aria-hidden className="absolute inset-y-0 w-px bg-[#EAB308]" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-10 h-10 rounded-full bg-[#EAB308] text-black text-sm">
            ⇆
          </span>
        </div>
        <span aria-hidden className="absolute top-3 left-3 text-[10px] tracking-[0.22em] uppercase bg-black/70 text-white px-2.5 py-1 rounded-full lg:text-[13px]">
          Before
        </span>
        <span aria-hidden className="absolute top-3 right-3 text-[10px] tracking-[0.22em] uppercase bg-[#EAB308] text-black px-2.5 py-1 rounded-full lg:text-[13px]">
          After
        </span>
        <label htmlFor={id} className="sr-only">
          Compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          data-cursor-label="Drag"
          className="absolute inset-0 w-full h-full opacity-0"
        />
      </div>
      <figcaption className="text-sm opacity-70 lg:text-base">{caption}</figcaption>
    </figure>
  );
}
