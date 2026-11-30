import type { Metadata } from "next";
import { SECTIONS, SHORT_VERSION, LAST_UPDATED } from "@/lib/privacy";
import { formatDate } from "@/lib/insights";
import JsonLd from "@/components/ui/json-ld";
import { breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy & Cookies",
  description:
    "Studio Mizani sets no tracking cookies and runs no analytics. What the contact form collects, how long we keep it, and your rights.",
  alternates: { canonical: "https://studiomizani.com/privacy" },
};

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-4 lg:text-[13px]">{children}</p>;
}

export default function Privacy() {
  return (
    <main id="main" className="w-full overflow-x-hidden">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy & cookies", path: "/privacy" },
        ])}
      />

      <section className="px-4 lg:px-14 pt-28 lg:pt-36 pb-12 lg:pb-16">
        <p className="text-[10px] tracking-[0.25em] uppercase opacity-60 mb-6 lg:text-[13px]">
          Studio Mizani / Privacy &amp; cookies
        </p>
        <h1 className="text-[clamp(3.5rem,12vw,150px)] leading-[0.9] tracking-tight" style={{ fontFamily: "borish" }}>
          PRIVACY
          <br />
          <span className="text-[var(--accent-text)]">&amp; COOKIES.</span>
        </h1>
        <p className="max-w-2xl mt-8 text-lg lg:text-2xl leading-snug">{SHORT_VERSION}</p>
        <p className="mt-6 text-xs tracking-[0.18em] uppercase opacity-70 lg:text-sm">
          Last updated <time dateTime={LAST_UPDATED}>{formatDate(LAST_UPDATED)}</time>
        </p>
      </section>

      <section aria-label="Details" className="px-4 lg:px-14 pb-24 lg:pb-32">
        {SECTIONS.map((s) => (
          <div
            key={s.label}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 lg:gap-20 py-10 lg:py-14 border-t border-foreground/10"
          >
            <div>
              <Label>{s.label}</Label>
              <h2 className="text-2xl lg:text-3xl leading-tight">{s.heading}</h2>
            </div>
            <ul className="flex flex-col gap-3">
              {s.points.map((p) => (
                <li key={p} className="text-base lg:text-lg opacity-80 leading-relaxed border-l-2 border-[#EAB308] pl-4">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
