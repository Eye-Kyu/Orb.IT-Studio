import type { Metadata } from "next";
import Link from "next/link";
import { insights, formatDate } from "@/lib/insights";
import JsonLd from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Insights — Notes From Building Products in Nairobi",
  description:
    "Practical notes from Studio Mizani on what we build: M-Pesa payments, products for patchy data and modest phones, and AI features you can trust.",
  openGraph: {
    title: "Insights | Studio Mizani",
    description: "Notes from the studio on payments, performance and AI — from things we've actually built.",
    url: "https://studiomizani.com/insights",
  },
  alternates: { canonical: "https://studiomizani.com/insights" },
};

export default function InsightsIndex() {
  const sorted = [...insights].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <main id="main" className="w-full overflow-x-hidden">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <section className="px-4 lg:px-14 pt-28 lg:pt-36 pb-12 lg:pb-20">
        <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-6 lg:text-[13px]">Studio Mizani / Insights</p>
        <h1 className="text-[clamp(3.5rem,12vw,150px)] leading-[0.9] tracking-tight" style={{ fontFamily: "borish" }}>
          NOTES FROM
          <br />
          THE STUDIO.
        </h1>
        <p className="max-w-xl mt-8 text-base lg:text-lg opacity-75 leading-relaxed">
          What we&apos;ve learned building payments, products and AI features for real people — written from the
          work, not the trend cycle.
        </p>
      </section>

      <section aria-labelledby="articles" className="px-4 lg:px-14 pb-24 lg:pb-32">
        <h2 id="articles" className="sr-only">
          Articles
        </h2>
        <ul className="flex flex-col border-t border-foreground/10">
          {sorted.map((a, i) => (
            <li key={a.slug} className="border-b border-foreground/10">
              <Link
                href={`/insights/${a.slug}`}
                data-cursor-label="Read"
                className="group grid grid-cols-1 lg:grid-cols-[120px_1fr_200px] gap-3 lg:gap-10 py-10 lg:py-14"
              >
                <span aria-hidden className="text-2xl leading-none opacity-30" style={{ fontFamily: "borish" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex flex-col gap-3">
                  <span className="text-2xl lg:text-4xl leading-tight group-hover:text-[var(--accent-text)] transition-colors">
                    {a.title}
                  </span>
                  <span className="text-base lg:text-lg opacity-75 leading-relaxed max-w-3xl">{a.dek}</span>
                </span>
                <span className="flex flex-col gap-1 text-xs tracking-[0.18em] uppercase opacity-70 lg:text-sm lg:text-right">
                  <time dateTime={a.date}>{formatDate(a.date)}</time>
                  <span>{a.readMinutes} min read</span>
                  <span className="text-[var(--accent-text)] opacity-100">{a.tags[0]}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
