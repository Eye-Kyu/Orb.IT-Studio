import type { Metadata } from "next";
import Link from "next/link";
import { PROCESS, TERMS, FAQS } from "@/lib/engagement";
import TimezoneOverlap from "@/components/ui/timezone-overlap";
import NairobiClock from "@/components/ui/nairobi-clock";
import BookCall from "@/components/ui/book-call";
import JsonLd from "@/components/ui/json-ld";
import { breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Working With Us — Hiring a Nairobi Studio From Anywhere",
  description:
    "How Studio Mizani works with teams abroad: time zones, weekly demos, ownership of code and design, contracts, payments in USD, EUR, GBP or KES, data protection and support.",
  openGraph: {
    title: "Working With Us | Studio Mizani",
    description: "Time zones, ownership, contracts, payments and support — how we work with teams worldwide.",
    url: "https://studiomizani.com/working-with-us",
  },
  alternates: { canonical: "https://studiomizani.com/working-with-us" },
};

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-4 lg:text-[13px]">{children}</p>;
}

export default function WorkingWithUs() {
  return (
    <main id="main" className="w-full overflow-x-hidden">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Working with us", path: "/working-with-us" },
        ])}
      />
      <JsonLd data={faqSchema(FAQS)} />

      {/* Hero */}
      <section className="px-4 lg:px-14 pt-28 lg:pt-36 pb-12 lg:pb-20">
        <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-6 lg:text-[13px]">
          Studio Mizani / Working with us
        </p>
        <h1 className="text-[clamp(3.5rem,12vw,150px)] leading-[0.9] tracking-tight" style={{ fontFamily: "borish" }}>
          FROM NAIROBI.
          <br />
          <span className="text-[var(--accent-text)]">FOR ANYWHERE.</span>
        </h1>
        <p className="max-w-2xl mt-8 text-base lg:text-xl opacity-75 leading-relaxed">
          Hiring a studio in another country should feel like hiring one down the road. Here&apos;s exactly how we
          work with teams abroad — time zones, ownership, contracts, payments and support — so there are no
          surprises.
        </p>
        <div className="flex flex-wrap items-center gap-4 mt-10">
          <BookCall />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase border border-foreground/30 px-5 py-3 hover:border-[#EAB308] hover:text-[var(--accent-text)] transition-colors lg:text-sm"
          >
            Build a brief <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* Time zones */}
      <section
        aria-labelledby="tz-heading"
        className="px-4 lg:px-14 py-12 lg:py-16 border-y border-foreground/10 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 lg:gap-20"
      >
        <div>
          <Label>Time zones</Label>
          <h2 id="tz-heading" className="text-2xl lg:text-4xl leading-tight" style={{ fontFamily: "borish" }}>
            YOUR TIME &amp; OURS
          </h2>
        </div>
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
          <TimezoneOverlap className="lg:flex-1" />
          <div className="flex flex-col gap-2">
            <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 lg:text-[13px]">The studio right now</p>
            <NairobiClock />
          </div>
        </div>
      </section>

      {/* Process */}
      <section
        aria-labelledby="process-heading"
        className="px-4 lg:px-14 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20"
      >
        <div>
          <Label>How a project runs</Label>
          <h2 id="process-heading" className="text-2xl lg:text-4xl leading-tight" style={{ fontFamily: "borish" }}>
            FIVE STEPS. NO SURPRISES.
          </h2>
        </div>
        <ol className="flex flex-col">
          {PROCESS.map((s, i) => (
            <li key={s.title} className="flex gap-6 py-6 border-t border-foreground/10">
              <span aria-hidden className="text-2xl leading-none opacity-30 w-10 flex-shrink-0" style={{ fontFamily: "borish" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg lg:text-2xl leading-tight mb-2">{s.title}</h3>
                <p className="text-base lg:text-lg opacity-75 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Terms */}
      <section aria-labelledby="terms-heading" className="px-4 lg:px-14 pb-16 lg:pb-24">
        <h2 id="terms-heading" className="sr-only">
          Terms of working together
        </h2>
        <div className="flex flex-col">
          {TERMS.map((t) => (
            <div
              key={t.label}
              className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 lg:gap-20 py-10 lg:py-14 border-t border-foreground/10"
            >
              <div>
                <Label>{t.label}</Label>
                <h3 className="text-2xl lg:text-3xl leading-tight">{t.heading}</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {t.points.map((p) => (
                  <li key={p} className="text-base lg:text-lg opacity-80 leading-relaxed border-l-2 border-[#EAB308] pl-4">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        aria-labelledby="faq-heading"
        className="px-4 lg:px-14 pb-16 lg:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-10 lg:gap-20"
      >
        <div>
          <Label>Questions</Label>
          <h2 id="faq-heading" className="text-2xl lg:text-4xl leading-tight" style={{ fontFamily: "borish" }}>
            ASKED BEFORE.
          </h2>
        </div>
        <div className="flex flex-col">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-t border-foreground/10 last:border-b">
              <summary className="flex items-start justify-between gap-6 py-6 list-none [&::-webkit-details-marker]:hidden">
                <span className="text-lg lg:text-2xl leading-snug group-hover:text-[var(--accent-text)] transition-colors">
                  {f.q}
                </span>
                <span
                  aria-hidden
                  className="text-2xl leading-none mt-1 transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 -mt-2 text-base lg:text-lg opacity-75 leading-relaxed max-w-2xl">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-foreground/10 px-4 lg:px-14 py-16 lg:py-24 flex flex-col items-start gap-8">
        <p className="text-[clamp(2.5rem,7vw,96px)] leading-[0.92]" style={{ fontFamily: "borish" }}>
          LET&apos;S TALK.
        </p>
        <p className="max-w-xl text-base lg:text-lg opacity-75 leading-relaxed">
          Thirty minutes, in your time zone. Bring the idea; we&apos;ll bring honest questions and a rough plan.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <BookCall />
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs tracking-[0.22em] uppercase border border-foreground/30 px-5 py-3 hover:border-[#EAB308] hover:text-[var(--accent-text)] transition-colors lg:text-sm"
          >
            See the work <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
