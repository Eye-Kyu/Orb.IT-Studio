import type { Metadata } from "next";

import Orby from "@/components/ui/explainer";
import Subtopic from "@/components/ui/subheader";
import MarqueeDemo from "@/components/ui/marquee";
import Madividi from "@/components/ui/divs";
import Centertext from "@/components/ui/centrewriting";
import Miniservices from "@/components/ui/mini-services";
import { HoverImageLinks } from "@/components/ui/service";
import Landingpage from "@/components/ui/hero";
import MagneticTestimonials from "@/components/ui/testimoni";
import FeaturedWork from "@/components/ui/featured-work";
import BookCall from "@/components/ui/book-call";
import Link from "next/link";
import { insights, formatDate } from "@/lib/insights";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://studiomizani.com",
  },
};

export default function Home() {
  return (
    <main id="main" className="w-full overflow-x-hidden">
      <Landingpage lines={["MAKE WAVES...", "NOT RIPPLES"]} />

      <section className="py-24 lg:py-40 -mt-[80px] relative">
        <Orby>
          A design and engineering studio in Nairobi, working with teams
          around the world. We build the brands, websites and products that
          make people stop scrolling — and start buying.
        </Orby>
      </section>

      <section className="py-16 lg:py-28">
        <Madividi heading="ONE STUDIO. NO HAND-OFFS.">
          At <span className="underlining">Studio Mizani</span> the person you
          brief is the person who designs and builds. From an export logistics
          platform to a school management system, every project goes from
          sketch to launch in the same hands.
        </Madividi>
      </section>

      <section className="py-16 lg:py-28">
        <FeaturedWork />
      </section>

      <section className="py-16 lg:py-24 landingly">
        <HoverImageLinks />
      </section>

      <section aria-labelledby="from-the-studio" className="px-4 lg:px-14 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-4 lg:text-[13px]">Insights</p>
            <h2 id="from-the-studio" className="text-[clamp(2.5rem,7vw,96px)] leading-[0.92]" style={{ fontFamily: "borish" }}>
              FROM THE STUDIO.
            </h2>
          </div>
          <Link
            href="/insights"
            className="text-xs tracking-[0.22em] uppercase border-b border-foreground/30 pb-1 w-fit hover:border-[#EAB308] hover:text-[var(--accent-text)] transition-colors lg:text-sm"
          >
            All insights →
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {[...insights]
            .sort((a, b) => b.date.localeCompare(a.date))
            .slice(0, 3)
            .map((a) => (
              <li key={a.slug} className="border-t border-foreground/15 pt-6">
                <Link href={`/insights/${a.slug}`} data-cursor-label="Read" className="group flex flex-col gap-3">
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[var(--accent-text)] lg:text-[13px]">{a.tags[0]}</span>
                  <span className="text-xl lg:text-2xl leading-tight group-hover:text-[var(--accent-text)] transition-colors">{a.title}</span>
                  <span className="text-sm opacity-70 lg:text-base">
                    {formatDate(a.date)} · {a.readMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section className="py-16 lg:py-28">
        <Subtopic>LEAVING LASTING IMPRESSIONS</Subtopic>
        <div className="mt-12 lg:mt-16">
          <MagneticTestimonials />
        </div>
        <div className="mt-12 lg:mt-16 w-full">
          <MarqueeDemo />
        </div>
      </section>

      <section className="py-16 lg:py-28 placecenter flex-col space-y-10">
        <Subtopic>GOT SOMETHING IN MIND?</Subtopic>
        <Centertext>
          Build your brief in two minutes and get an instant timeline estimate.
          A real reply follows within 24 hours, wherever you are.
        </Centertext>
        <div className="flex flex-col lg:flex-row-reverse w-full lg:gap-3 items-center justify-center space-y-3 lg:space-y-0">
          <Miniservices href="/now">See what&apos;s on the bench</Miniservices>
          <Miniservices href="/work">Browse the work</Miniservices>
          <Miniservices href="/contact">Build your brief →</Miniservices>
        </div>
        <p className="text-sm opacity-70 lg:text-base">Rather talk it through?</p>
        <BookCall />
      </section>
    </main>
  );
}
