import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { insights, getInsight, formatDate, type Block } from "@/lib/insights";
import { caseStudies } from "@/lib/work-data";
import WorkCard from "@/components/ui/work-card";
import BookCall from "@/components/ui/book-call";
import JsonLd from "@/components/ui/json-ld";
import { noBreakHyphens } from "@/lib/utils";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.dek,
    openGraph: {
      type: "article",
      title: `${a.title} | Studio Mizani`,
      description: a.dek,
      url: `https://studiomizani.com/insights/${a.slug}`,
      publishedTime: a.date,
    },
    alternates: { canonical: `https://studiomizani.com/insights/${a.slug}` },
  };
}

function Render({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="text-2xl lg:text-3xl leading-tight mt-12 mb-4">{block.text}</h2>;
    case "p":
      return <p className="text-base lg:text-lg opacity-85 leading-[1.75] mb-6">{block.text}</p>;
    case "list":
      return (
        <ul className="flex flex-col gap-3 mb-8">
          {block.items.map((it) => (
            <li key={it} className="text-base lg:text-lg opacity-85 leading-relaxed border-l-2 border-[#EAB308] pl-4">
              {it}
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside className="my-10 py-8 border-y border-foreground/15">
          <p className="text-xl lg:text-3xl leading-snug">{block.text}</p>
        </aside>
      );
  }
}

export default async function InsightPage({ params }: PageProps) {
  const { slug } = await params;
  const a = getInsight(slug);
  if (!a) notFound();
  const related = a.related
    .map((s) => caseStudies.find((c) => c.slug === s))
    .filter((c): c is NonNullable<typeof c> => !!c);
  const others = insights.filter((i) => i.slug !== a.slug);

  return (
    <main id="main" className="w-full overflow-x-hidden">
      <JsonLd data={articleSchema(a)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: a.title, path: `/insights/${a.slug}` },
        ])}
      />

      <article>
        <header className="px-4 lg:px-14 pt-28 lg:pt-36 pb-10 lg:pb-16 border-b border-foreground/10">
          <Link href="/insights" className="text-[10px] tracking-[0.25em] uppercase opacity-60 hover:opacity-100 lg:text-[13px]">
            ← All insights
          </Link>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] tracking-[0.25em] uppercase mt-8 mb-6 lg:text-[13px]">
            <span className="text-[var(--accent-text)]">{a.tags.join(" · ")}</span>
            <span className="opacity-60">
              <time dateTime={a.date}>{formatDate(a.date)}</time> · {a.readMinutes} min read
            </span>
          </p>
          <h1 className="text-[clamp(2.5rem,7vw,96px)] leading-[0.95] tracking-tight max-w-5xl" style={{ fontFamily: "borish" }}>
            {noBreakHyphens(a.title)}
          </h1>
          <p className="max-w-3xl mt-8 text-lg lg:text-2xl opacity-80 leading-relaxed">{a.dek}</p>
          <p className="mt-8 text-xs tracking-[0.18em] uppercase opacity-70 lg:text-sm">By Studio Mizani, Nairobi</p>
        </header>

        <div className="px-4 lg:px-14 py-12 lg:py-20">
          <div className="max-w-[68ch] mx-auto">
            {a.body.map((b, i) => (
              <Render key={i} block={b} />
            ))}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="px-4 lg:px-14 py-16 lg:py-24 border-t border-foreground/10">
          <h2 id="related" className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-10 lg:text-[13px]">
            From the work
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {related.map((c, i) => (
              <WorkCard key={c.slug} study={c} index={i} />
            ))}
          </div>
        </section>
      )}

      <section className="px-4 lg:px-14 py-16 lg:py-20 border-t border-foreground/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <p className="text-2xl lg:text-4xl leading-tight max-w-xl">Working on something like this?</p>
          <p className="text-sm opacity-70 mt-3 lg:text-base">Thirty minutes, booked in your time zone.</p>
        </div>
        <BookCall />
      </section>

      {others.length > 0 && (
        <section aria-labelledby="more" className="px-4 lg:px-14 pb-24 lg:pb-32">
          <h2 id="more" className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-6 lg:text-[13px]">
            More insights
          </h2>
          <ul className="flex flex-col border-t border-foreground/10">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-foreground/10">
                <Link
                  href={`/insights/${o.slug}`}
                  data-cursor-label="Read"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-6"
                >
                  <span className="text-xl lg:text-3xl group-hover:text-[var(--accent-text)] transition-colors">{o.title}</span>
                  <span className="text-xs tracking-[0.18em] uppercase opacity-70 lg:text-sm">
                    {o.readMinutes} min read <span aria-hidden className="ml-2">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
