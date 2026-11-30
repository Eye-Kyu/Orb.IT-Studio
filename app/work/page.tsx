import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/lib/work-data";
import WorkCard from "@/components/ui/work-card";
import BookCall from "@/components/ui/book-call";

export const metadata: Metadata = {
  title: "Portfolio — Websites, Apps & Products",
  description:
    "Case studies from Studio Mizani: websites, web apps, platforms and our own products, designed and built in Nairobi for clients across logistics, retail, education and more.",
  openGraph: {
    title: "Work | Studio Mizani",
    description: "Websites, platforms and products, designed and built in Nairobi.",
    url: "https://studiomizani.com/work",
  },
  alternates: { canonical: "https://studiomizani.com/work" },
};

export default function WorkIndex() {
  // Client work leads with cross-border projects (those with a `reach`).
  const client = caseStudies
    .filter((c) => c.kind === "client" && c.featured)
    .sort((a, b) => Number(!!b.reach) - Number(!!a.reach));
  const products = caseStudies.filter((c) => c.kind === "product");
  const more = caseStudies.filter((c) => c.kind === "client" && !c.featured);

  return (
    <main id="main" className="w-full overflow-x-hidden">
      <section className="px-4 lg:px-14 pt-28 lg:pt-36 pb-12 lg:pb-20">
        <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-6 lg:text-[13px]">Studio Mizani / Work</p>
        <h1
          className="text-[clamp(3.5rem,12vw,150px)] leading-[0.9] tracking-tight"
          style={{ fontFamily: "borish" }}
        >
          THE WORK.
        </h1>
        <p className="max-w-xl mt-8 text-base lg:text-lg opacity-75 leading-relaxed">
          No stock mock-ups. Real sites and products, live or in active development, for clients across
          logistics, retail, education and more — every one designed and built in our studio.
        </p>
      </section>

      <section aria-labelledby="client-work" className="px-4 lg:px-14 pb-20 lg:pb-28">
        <h2 id="client-work" className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-8 lg:text-[13px]">
          Selected client work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
          {client.map((c, i) => (
            <WorkCard key={c.slug} study={c} index={i} />
          ))}
        </div>
      </section>

      {products.length > 0 && (
        <section aria-labelledby="products" className="px-4 lg:px-14 py-16 lg:py-24 border-t border-foreground/10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 lg:gap-20 mb-12 lg:mb-16">
            <h2 id="products" className="text-[clamp(2.5rem,6vw,80px)] leading-[0.92]" style={{ fontFamily: "borish" }}>
              PRODUCTS WE&apos;VE BUILT.
            </h2>
            <p className="text-base lg:text-lg opacity-75 leading-relaxed max-w-xl self-end">
              Alongside client work we design, build and run our own products. It keeps us honest about
              what it takes to ship software people rely on — data models, AI, payments and all.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {products.map((c, i) => (
              <WorkCard key={c.slug} study={c} index={i} />
            ))}
          </div>
        </section>
      )}

      {more.length > 0 && (
        <section className="px-4 lg:px-14 pb-24 lg:pb-32">
          <div className="w-full h-px bg-foreground/10 mb-10" />
          <h2 className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-8 lg:text-[13px]">More from the archive</h2>
          <ul className="flex flex-col">
            {more.map((c) => (
              <li key={c.slug} className="border-b border-foreground/10">
                <Link
                  href={`/work/${c.slug}`}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6"
                >
                  <span className="text-2xl lg:text-4xl group-hover:text-[var(--accent-text)] transition-colors" style={{ fontFamily: "borish" }}>
                    {c.client}
                  </span>
                  <span className="text-xs tracking-[0.18em] uppercase opacity-70 lg:text-sm">
                    {c.sector} · {c.year} <span aria-hidden className="ml-2">↗</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="px-4 lg:px-14 pb-28 flex flex-col items-start gap-6">
        <p className="text-2xl lg:text-4xl max-w-2xl leading-tight">
          Want yours here next?
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase border border-foreground/30 px-6 py-3 hover:border-[#EAB308] hover:text-[var(--accent-text)] transition-colors lg:text-sm"
        >
          Build a brief <span aria-hidden>→</span>
        </Link>
        <BookCall variant="outline">Or book a call</BookCall>
      </section>
    </main>
  );
}
