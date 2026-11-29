import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, getNextCaseStudy } from "@/lib/work-data";
import { services } from "@/lib/services-data";
import { WorkCover } from "@/components/ui/work-card";
import JsonLd from "@/components/ui/json-ld";
import { noBreakHyphens } from "@/lib/utils";
import Image from "next/image";
import BookCall from "@/components/ui/book-call";
import BeforeAfter from "@/components/ui/before-after";
import { breadcrumbSchema, caseStudySchema } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.client} Case Study — ${c.sector}`,
    description: c.summary,
    openGraph: {
      title: `${c.client} | Studio Mizani`,
      description: c.summary,
      url: `https://studiomizani.com/work/${c.slug}`,
      ...(c.image ? { images: [{ url: c.image }] } : {}),
    },
    alternates: { canonical: `https://studiomizani.com/work/${c.slug}` },
  };
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-4 lg:text-[13px]">{children}</p>;
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const next = getNextCaseStudy(c.slug);
  const serviceNames = c.services
    .map((s) => services.find((x) => x.slug === s))
    .filter(Boolean)
    .map((s) => s!);

  return (
    <main id="main" className="w-full overflow-x-hidden">
      <JsonLd data={caseStudySchema(c)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
          { name: c.client, path: `/work/${c.slug}` },
        ])}
      />
      {/* Header */}
      <section className="px-4 lg:px-14 pt-28 lg:pt-36 pb-10">
        <Link href="/work" className="text-[10px] tracking-[0.25em] uppercase opacity-60 hover:opacity-100 lg:text-[13px]">
          ← All work
        </Link>
        <p className="flex flex-wrap items-center gap-3 text-[10px] tracking-[0.25em] uppercase mt-8 mb-4 lg:text-[13px]">
          <span className="opacity-60">
            {c.client} · {c.sector} · {c.year}
          </span>
          {c.kind === "product" && (
            <span className="bg-[#EAB308] text-black px-2.5 py-1 rounded-full tracking-[0.2em]">Studio product</span>
          )}
          {c.reach && <span className="border border-foreground/30 px-2.5 py-1 rounded-full tracking-[0.2em]">{c.reach}</span>}
        </p>
        <h1
          className="text-[clamp(3rem,9vw,120px)] leading-[0.92] tracking-tight max-w-5xl"
          style={{ fontFamily: "borish" }}
        >
          {noBreakHyphens(c.title)}
        </h1>
        <p className="max-w-2xl mt-8 text-base lg:text-xl opacity-75 leading-relaxed">{c.summary}</p>

        <div className="flex flex-wrap gap-4 mt-10">
          {c.liveUrl && (
            <a
              href={c.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase bg-[#EAB308] text-black px-5 py-3 hover:bg-yellow-400 transition-colors lg:text-sm"
            >
              Visit live site <span aria-hidden>↗</span>
            </a>
          )}
          {c.repoUrl && (
            <a
              href={c.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase border border-foreground/30 px-5 py-3 hover:border-[#EAB308] hover:text-[var(--accent-text)] transition-colors lg:text-sm"
            >
              See the code <span aria-hidden>↗</span>
            </a>
          )}
        </div>
      </section>

      {/* Cover */}
      <section className="px-4 lg:px-14">
        <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-foreground/5 border border-foreground/10">
          <WorkCover study={c} priority />
        </div>
      </section>

      {/* Facts */}
      <section className="px-4 lg:px-14 py-12 grid grid-cols-2 lg:grid-cols-4 gap-8 border-b border-foreground/10">
        <div>
          <Label>Client</Label>
          <p className="text-sm lg:text-base">{c.client}</p>
        </div>
        <div>
          <Label>Sector</Label>
          <p className="text-sm lg:text-base">{c.sector}</p>
        </div>
        <div>
          <Label>Services</Label>
          <ul className="text-sm flex flex-col gap-1 lg:text-base">
            {serviceNames.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="hover:text-[var(--accent-text)] capitalize">
                  {s.title.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Label>Stack</Label>
          <p className="text-sm opacity-80 lg:text-base">{c.stack.join(" · ")}</p>
        </div>
      </section>

      {/* Story */}
      <section className="px-4 lg:px-14 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        <Label>The challenge</Label>
        <p className="text-xl lg:text-3xl leading-snug">{c.challenge}</p>
      </section>

      <section className="px-4 lg:px-14 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        <Label>How we approached it</Label>
        <ol className="flex flex-col">
          {c.approach.map((a, i) => (
            <li key={i} className="flex gap-6 py-5 border-t border-foreground/10">
              <span aria-hidden className="text-2xl leading-none opacity-30 w-10 flex-shrink-0" style={{ fontFamily: "borish" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-base lg:text-lg opacity-85 leading-relaxed">{a}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-4 lg:px-14 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
        <Label>What we shipped</Label>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {c.built.map((b) => (
            <li key={b} className="text-sm opacity-80 border-l-2 border-[#EAB308] pl-4 py-1 lg:text-base">
              {b}
            </li>
          ))}
        </ul>
      </section>

      {c.decisions && c.decisions.length > 0 && (
        <section className="px-4 lg:px-14 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
          <div>
            <Label>Key decisions</Label>
            <p className="text-sm opacity-70 max-w-xs leading-relaxed lg:text-base">
              The calls that shaped the build, and why we made them.
            </p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {c.decisions.map((d, i) => (
              <li key={d.title} className="flex flex-col gap-3 border-t border-foreground/10 pt-6">
                <span aria-hidden className="text-[10px] tracking-[0.25em] uppercase text-[var(--accent-text)] lg:text-[13px]">
                  Decision {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-xl lg:text-2xl leading-tight">{d.title}</h3>
                <p className="text-sm lg:text-base opacity-75 leading-relaxed">{d.why}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {c.gallery && c.gallery.length > 0 && (
        <section className="px-4 lg:px-14 pb-16 lg:pb-24">
          <Label>Inside the build</Label>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end mt-6">
            {c.gallery.map((g) =>
              g.device === "mobile" ? (
                <figure key={g.src} className="lg:col-span-3 flex flex-col gap-3">
                  <div className="relative mx-auto w-[min(100%,300px)] aspect-[390/844] overflow-hidden rounded-[2rem] border-[6px] border-foreground/85 bg-foreground/5 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.5)]">
                    <Image src={g.src} alt={g.alt} fill sizes="300px" className="object-cover object-top" />
                  </div>
                  <figcaption className="text-sm opacity-70 text-center lg:text-base">{g.caption}</figcaption>
                </figure>
              ) : (
                <figure key={g.src} className="lg:col-span-9 flex flex-col gap-3 lg:[&:nth-child(2n)]:col-start-4">
                  <div className="overflow-hidden rounded-md border border-foreground/10 bg-foreground/5 shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)]">
                    <div aria-hidden className="flex items-center gap-1.5 px-3 h-7 bg-foreground/[0.06] border-b border-foreground/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
                      <span className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
                    </div>
                    <div className="relative aspect-[16/10]">
                      <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 70vw, 92vw" className="object-cover object-top" />
                    </div>
                  </div>
                  <figcaption className="text-sm opacity-70 lg:text-base">{g.caption}</figcaption>
                </figure>
              )
            )}
          </div>
        </section>
      )}

      {c.beforeAfter && (
        <section className="px-4 lg:px-14 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20">
          <Label>Before &amp; after</Label>
          <BeforeAfter {...c.beforeAfter} alt={c.client} />
        </section>
      )}

      {c.outcomes.length > 0 && (
        <section className="px-4 lg:px-14 py-16 lg:py-24 border-y border-foreground/10">
          <Label>Results</Label>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-6">
            {c.outcomes.map((o) => (
              <li key={o.label} className="flex flex-col gap-2">
                <span className="text-[clamp(3.5rem,9vw,120px)] leading-none" style={{ fontFamily: "borish" }}>
                  {o.value}
                </span>
                <span className="text-sm lg:text-base opacity-75 max-w-xs">{o.label}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Talk */}
      <section className="px-4 lg:px-14 py-16 lg:py-20 border-t border-foreground/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <p className="text-2xl lg:text-4xl leading-tight max-w-xl">
            {c.kind === "product" ? "Building something like this?" : "Want a project like this?"}
          </p>
          <p className="text-sm opacity-70 mt-3 lg:text-base">Thirty minutes, booked in your time zone.</p>
        </div>
        <BookCall />
      </section>

      {/* Next */}
      <section className="border-t border-foreground/10">
        <Link href={`/work/${next.slug}`} className="group block px-4 lg:px-14 py-16 lg:py-24">
          <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-4 lg:text-[13px]">Next project</p>
          <p
            className="text-[clamp(2.5rem,8vw,110px)] leading-none group-hover:text-[var(--accent-text)] transition-colors"
            style={{ fontFamily: "borish" }}
          >
            {next.client} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-3">→</span>
          </p>
        </Link>
      </section>
    </main>
  );
}
