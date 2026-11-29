"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Rule from "./rule";
import NairobiClock from "./nairobi-clock";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Solutions", href: "/solutions" },
  { label: "Agency", href: "/agency" },
  { label: "Working with us", href: "/working-with-us" },
  { label: "Insights", href: "/insights" },
  { label: "Now", href: "/now" },
  { label: "Contact", href: "/contact" },
];

const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/studiomizan" },
  { label: "Instagram", href: "https://www.instagram.com/studiomizan" },
  { label: "TikTok", href: "https://www.tiktok.com/@studiomizan" },
  { label: "GitHub", href: "https://github.com/Eye-Kyu" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ft-brand",
        { clipPath: "inset(0 100% 0 0)", transformOrigin: "left center" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2,
          ease: "power3.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".ft-col",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.1,
          delay: 0.3,
          scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );

      gsap.fromTo(
        ".ft-bottom",
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.7,
          delay: 0.5,
          scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none none" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="w-full">
      <Rule />

      <div className="px-4 lg:px-14 pt-12 pb-8 lg:pt-16 lg:pb-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-12 lg:gap-0">
          {/* Left — identity */}
          <div className="ft-col lg:w-2/5 flex flex-col gap-6">
            <div className="ft-brand overflow-hidden">
              <h2
                className="text-3xl lg:text-4xl leading-none tracking-tight"
                style={{ fontFamily: "borish" }}
              >
                STUDIO MIZANI
              </h2>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-sm opacity-70 lg:text-base">Nairobi, Kenya</p>
              <p className="text-xs opacity-60 lg:text-sm">Est. 2020 · Working with teams worldwide</p>
            </div>

            {/* live studio status */}
            <NairobiClock />

            <a
              href="mailto:hello@studiomizani.com"
              className="text-sm text-[var(--brand-lagoon)] hover:opacity-75 transition-colors duration-200 w-fit lg:text-base"
            >
              hello@studiomizani.com
            </a>
          </div>

          {/* Right — nav + socials */}
          <div className="flex flex-col sm:flex-row gap-12 lg:gap-24 lg:ml-auto">
            {/* Navigate */}
            <div className="ft-col flex flex-col gap-4">
              <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-1 lg:text-[13px]">
                Navigate
              </p>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm opacity-70 hover:opacity-100 hover:text-[var(--accent-text)] transition-all duration-200 lg:text-base"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Connect */}
            <div className="ft-col flex flex-col gap-4">
              <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-1 lg:text-[13px]">
                Connect
              </p>
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm opacity-70 hover:opacity-100 hover:text-[var(--accent-text)] transition-all duration-200 lg:text-base"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="ft-bottom mt-12 pt-6 border-t border-foreground/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-xs opacity-60 lg:text-sm">
            &copy; {new Date().getFullYear()} Studio Mizani. All rights reserved.
          </p>
          <p className="text-xs opacity-60 lg:text-sm">Crafted in Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
}
