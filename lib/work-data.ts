// Case studies — sourced from the public GitHub portfolio (github.com/Eye-Kyu)
// and the live deployments. Everything here is factual about what was built.
//
// `outcomes` is intentionally empty: add real numbers only when a client has
// shared them (e.g. "Quote requests up 3x in the first month"). Pages hide the
// outcomes block when the list is empty.

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  sector: string;
  year: string;
  services: string[]; // slugs from lib/services-data.ts
  summary: string;
  challenge: string;
  approach: string[];
  built: string[];
  stack: string[];
  image?: string; // screenshot in /public/work
  accent: string; // brand colour used for the cover when there's no image
  liveUrl?: string;
  repoUrl?: string;
  outcomes: string[];
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "kizazi",
    client: "Kizazi",
    title: "A living family memory",
    sector: "Heritage · Product",
    year: "2026",
    services: ["app-development", "it-consulting"],
    summary:
      "A multi-generational family heritage platform: genealogy, archive and storytelling, with an immersive 3D family view.",
    challenge:
      "Family trees break on real families: polygamy, adoption, remarriage, clan systems and disputed parentage are the norm, not edge cases. Families also needed to start from a single photo or document, not hours of data entry.",
    approach: [
      "A graph-native model where every relationship is a claim with a verification level and linked evidence.",
      "AI extraction that turns an uploaded document or photo into people and relationships, validated before it is saved.",
      "Shared edits go through suggestion, review and approval, so every change is auditable.",
      "An immersive WebGL \"family galaxy\" with a lightweight fallback for low-bandwidth phones.",
    ],
    built: [
      "Family tree, timeline and map views, plus a 3D family galaxy",
      "Document extraction, transcription and family interviews",
      "Evidence vault, memorials and time capsules",
    ],
    stack: ["Next.js 15", "TypeScript", "Hono", "Neo4j", "Cloudinary", "Claude API", "three.js", "Turborepo"],
    accent: "#9a3412",
    outcomes: [],
    featured: true,
  },
  {
    slug: "turf-gong",
    client: "Turf Gong",
    title: "Fantasy football for street football",
    sector: "Sport · Community",
    year: "2026",
    services: ["app-development"],
    summary:
      "An FPL-style fantasy league for a weekly 4–6-a-side street football group in Nairobi, with live scoring, fines and stats.",
    challenge:
      "Fantasy football assumes fixed real-world teams. This group has none: whoever shows up on game day is sorted into new teams each week, so squads, scoring and stats all had to work on top of that fluid reality.",
    approach: [
      "Modelled game-day teams as ephemeral weekly groupings, separate from each manager's persistent fantasy squad.",
      "Clear roles (super admin, organiser, manager), with permissions enforced on the server, never just in the UI.",
      "Built for the group chat: an installable app with push notifications, a feed, comments and reactions.",
    ],
    built: [
      "Fantasy squads, gameweeks, live scoring and leaderboards",
      "Organiser tools: attendance, team sorting, fines and appeals, point adjustments",
      "Predictions, duels and mini-leagues, player-of-the-week votes, awards and photos",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL (Neon)", "Drizzle ORM", "Vitest"],
    image: "/work/turf-gong.png",
    accent: "#15803d",
    liveUrl: "https://turf-gong.vercel.app",
    repoUrl: "https://github.com/Eye-Kyu/Fantasy-Turf",
    outcomes: [],
    featured: true,
  },
  {
    slug: "bravair-logistics",
    client: "Bravair Logistics",
    title: "From farm to global market",
    sector: "Export logistics",
    year: "2026",
    services: ["web-design", "branding"],
    summary:
      "A lead-generation site for an export coordinator moving Kenyan horticulture and floriculture produce to buyers worldwide.",
    challenge:
      "Bravair sells trust to two very different audiences: overseas buyers who need confidence in the cold chain, and local farmers who need a reason to join the network. One site had to speak to both without diluting either.",
    approach: [
      "Split the journey into two clear paths — buyers (quote request) and farmers (sourcing registration) — each with its own form.",
      "Built an interactive transit-time estimator so buyers get a useful answer before they ever talk to sales.",
      "Gave trust its own page: how produce is vetted, tracked and handled at every leg.",
      "Kept all content in plain data files so the team can update copy without touching page code.",
    ],
    built: [
      "13-page marketing site: services, horticulture, floriculture, how it works, trust, FAQ, legal",
      "Quote request and farmer registration forms",
      "Shipping transit-time estimator tool",
      "Sticky header with a 24/7 cargo hotline strip",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4"],
    image: "/work/bravair.png",
    accent: "#1e2a78",
    liveUrl: "https://sky-fresh-logistics.vercel.app",
    repoUrl: "https://github.com/Eye-Kyu/SkyFreshLogistics",
    outcomes: [],
    featured: true,
  },
  {
    slug: "wanderer-tribe",
    client: "Wanderer Tribe",
    title: "Journeys worth leaving home for",
    sector: "Travel & tourism",
    year: "2026",
    services: ["web-design", "digital-marketing"],
    summary:
      "An immersive travel site for a company curating journeys across Africa, Asia and the Middle East.",
    challenge:
      "Travel is bought on feeling. The site had to make someone want to be somewhere before they'd read a single itinerary — then make enquiring effortless.",
    approach: [
      "Led with full-bleed cinematic video so the destination does the selling.",
      "Used motion (GSAP, smooth scrolling, parallax tilt) to pace the story without slowing the page.",
      "Put a travel-enquiry call to action and WhatsApp chat one tap away on every screen.",
      "Wired enquiries straight to email and added analytics and speed monitoring from day one.",
    ],
    built: [
      "Destination and experience pages with masonry galleries",
      "Travel enquiry flow with email delivery",
      "WhatsApp quick-chat button",
      "Sitemap, analytics and Core Web Vitals monitoring",
    ],
    stack: ["Next.js", "TypeScript", "GSAP", "Framer Motion", "Lenis", "Resend"],
    image: "/work/wanderer-tribe.png",
    accent: "#0f766e",
    liveUrl: "https://tribe-wander.vercel.app",
    repoUrl: "https://github.com/Eye-Kyu/Wanderer-Tribe",
    outcomes: [],
    featured: true,
  },
  {
    slug: "county-supermarket",
    client: "County Supermarket",
    title: "A local chain, online",
    sector: "Retail",
    year: "2026",
    services: ["web-design", "branding"],
    summary:
      "The online home of a supermarket chain serving Murang'a, Kirinyaga, Kiambu and Nairobi.",
    challenge:
      "Shoppers wanted to know what's in store, which branch is closest and whether it's open — on a phone, often on a slow connection.",
    approach: [
      "Mobile-first layouts, because most shoppers arrive on a phone.",
      "Organised everything by department — fresh, bakery, butchery, electronics, household.",
      "Branch information front and centre, across all four counties.",
    ],
    built: [
      "Department and branch pages",
      "Responsive, lightweight front end with motion where it helps",
      "Analytics to see what shoppers look for",
    ],
    stack: ["Next.js", "TypeScript", "shadcn/ui", "GSAP"],
    image: "/work/county-supermarket.png",
    accent: "#b91c1c",
    liveUrl: "https://county-supermarket.vercel.app",
    repoUrl: "https://github.com/Eye-Kyu/County-supermarket",
    outcomes: [],
    featured: true,
  },
  {
    slug: "school-manager",
    client: "School Manager",
    title: "One platform for the whole school",
    sector: "Education · SaaS",
    year: "2026",
    services: ["app-development", "it-consulting"],
    summary:
      "A multi-tenant school management platform for parents, students, teachers and admins.",
    challenge:
      "Schools juggle WhatsApp groups, paper and spreadsheets. Any replacement must keep each school's data strictly separate and work for parents who only have a phone.",
    approach: [
      "Designed for multi-tenancy from day one, with row-level security in the database so one school can never see another's data.",
      "Shipped as an installable PWA first, with a React Native app on the roadmap.",
      "Organised as a monorepo with shared types and UI, plus written architecture decisions and runbooks.",
    ],
    built: [
      "Role-based portals for parents, students, teachers and admins",
      "Assignment submissions, avatars and a document library",
      "NestJS API with PostgreSQL and row-level security",
    ],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Supabase", "Turborepo"],
    image: "/work/school-manager.png",
    accent: "#4338ca",
    liveUrl: "https://school-management-web-teal.vercel.app",
    repoUrl: "https://github.com/Eye-Kyu/School-Management",
    outcomes: [],
    featured: true,
  },
  {
    slug: "tanus-collection",
    client: "Tanus Collection",
    title: "Quiet luxury, paid by M-Pesa",
    sector: "Fashion retail",
    year: "2026",
    services: ["web-design", "app-development", "branding"],
    summary:
      "A storefront and owner admin for a Nairobi boutique selling women's apparel, shoes and fragrance, with M-Pesa checkout.",
    challenge:
      "A boutique sells on look and feel, but its customers pay by M-Pesa on a phone. The store had to feel editorial and premium while making mobile-money checkout reliable, even when Safaricom's confirmation arrives late.",
    approach: [
      "A \"Quiet Luxury Editorial\" design direction, with Day and Night modes.",
      "M-Pesa STK push checkout: prices and stock are re-read from the database when an order is placed, and payment confirmation marks the order paid and reduces stock exactly once.",
      "If Safaricom's callback is slow, the server asks Daraja for the result directly; a failed payment can be retried on the same or another number.",
      "An admin panel so the owner can run campaigns and manage the catalogue without a developer.",
    ],
    built: [
      "Responsive storefront for phones, tablets and desktops",
      "M-Pesa (Safaricom Daraja) checkout with order tracking",
      "Owner admin: products, orders, campaigns, lookbooks and photo uploads",
    ],
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Motion", "PostgreSQL", "Drizzle ORM", "Safaricom Daraja"],
    accent: "#7c5c46",
    liveUrl: "https://tanus-collections.vercel.app",
    outcomes: [],
    featured: false,
  },
  {
    slug: "propertyos",
    client: "PropertyOS",
    title: "Property management, run from one place",
    sector: "Real estate · SaaS",
    year: "2026",
    services: ["app-development", "it-consulting"],
    summary:
      "A property management platform covering properties, tenants, work orders, inspections, utilities and accounting.",
    challenge:
      "Property managers track rent, repairs, inspections and the books across separate spreadsheets and messages. They needed one system that keeps each organisation's data separate and does the routine checks for them.",
    approach: [
      "Every query is scoped to the signed-in user's organisation, with role-based team permissions.",
      "A daily 06:00 (Nairobi time) job bills rent, emails tenants with reminders, flags overdue and compliance items, and schedules preventive maintenance. It is safe to re-run, so nothing is ever billed twice.",
      "AI-drafted reports using Claude, with structured output.",
    ],
    built: [
      "Properties, assets, inspections, utilities and work orders",
      "Accounting workspace with bank-statement CSV import",
      "Tenant portal and team management",
      "Reports and email notifications",
    ],
    stack: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "Hono", "PostgreSQL", "Drizzle ORM", "Better Auth"],
    accent: "#334155",
    repoUrl: "https://github.com/Eye-Kyu/propertyos",
    outcomes: [],
    featured: false,
  },
  {
    slug: "mwakie-visuals",
    client: "Mwakie Visuals",
    title: "A portfolio that gets out of the way",
    sector: "Photography",
    year: "2025",
    services: ["web-design"],
    summary: "A portfolio site for a Nairobi photographer, built to let the work lead.",
    challenge:
      "Photographers are judged on their images. The site had to load large galleries quickly and keep the interface quiet.",
    approach: [
      "Gallery-first layout with minimal chrome.",
      "Optimised image loading so big portfolios stay fast on mobile.",
    ],
    built: ["Portfolio galleries", "About and booking contact"],
    stack: ["JavaScript", "HTML", "CSS"],
    accent: "#a16207",
    repoUrl: "https://github.com/Eye-Kyu/Mwakie-Visuals",
    outcomes: [],
    featured: false,
  },
  {
    slug: "smart-pos",
    client: "Smart POS",
    title: "Checkout in a browser",
    sector: "Retail tech",
    year: "2026",
    services: ["app-development"],
    summary:
      "A web-based point-of-sale system that uses the device camera as a barcode and QR scanner.",
    challenge:
      "Small shops can't always afford dedicated POS hardware. This one runs on any phone, tablet or laptop they already own.",
    approach: [
      "Camera-based barcode and QR scanning instead of a separate scanner.",
      "Simple, fast checkout screens built for the counter.",
    ],
    built: ["Product scanning", "Cart and checkout flow"],
    stack: ["React", "JavaScript"],
    accent: "#047857",
    repoUrl: "https://github.com/Eye-Kyu/Smart-POS",
    outcomes: [],
    featured: false,
  },
  {
    slug: "fleetstar-cars",
    client: "Fleetstar Cars",
    title: "Car hire, booked and paid",
    sector: "Mobility",
    year: "2025",
    services: ["web-design", "app-development"],
    summary: "A car-hire site where customers browse the fleet and pay online.",
    challenge:
      "Car hire runs on phone calls and back-and-forth. Customers wanted to see what's available and book it in one go.",
    approach: ["Fleet browsing with clear pricing.", "Online payment built into the booking flow."],
    built: ["Fleet catalogue", "Booking with card payments via Stripe"],
    stack: ["React", "JavaScript", "Stripe"],
    accent: "#1d4ed8",
    repoUrl: "https://github.com/Eye-Kyu/Fleetstar-Cars",
    outcomes: [],
    featured: false,
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

export function getNextCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}

export function getCaseStudiesForService(serviceSlug: string) {
  return caseStudies.filter((c) => c.services.includes(serviceSlug));
}
