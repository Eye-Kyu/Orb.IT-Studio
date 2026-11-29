// ─────────────────────────────────────────────────────────────────────────────
// DRAFT — CONFIRM BEFORE MERGING.
// Everything on /working-with-us comes from this file. These are common studio
// defaults, written so an overseas client can see how hiring us works. They are
// commitments once published: change anything that doesn't match how Studio
// Mizani actually works (especially IP, governing law, payment terms and
// support times) before this goes live.
// ─────────────────────────────────────────────────────────────────────────────

export interface Step {
  title: string;
  body: string;
}

export interface Term {
  label: string;
  heading: string;
  points: string[];
}

export interface Faq {
  q: string;
  a: string;
}

export const PROCESS: Step[] = [
  {
    title: "A short call",
    body: "Thirty minutes, booked in your time zone. We learn what you're building, who it's for and what success looks like. No pitch deck.",
  },
  {
    title: "A written proposal",
    body: "Within a few working days: scope, timeline, fixed price and what you'll have at each milestone. If something is uncertain, we say so and price it as a separate phase.",
  },
  {
    title: "Build in weekly cycles",
    body: "Every week you see working progress — a link you can click, not a status report. Feedback goes straight into the next cycle.",
  },
  {
    title: "Launch",
    body: "We handle deployment, analytics and the handover: your accounts, your repositories, your documentation.",
  },
  {
    title: "Support after launch",
    body: "A warranty period for fixes, then an optional care plan for updates, monitoring and new features.",
  },
];

export const TERMS: Term[] = [
  {
    label: "Communication",
    heading: "One person, one thread",
    points: [
      "You talk to the person designing and building your project — no account managers in between.",
      "Day-to-day on email, Slack or WhatsApp, whichever your team already uses.",
      "Designs in Figma and code in a GitHub repository you can see from day one.",
      "A written update every week, even when the week was quiet.",
    ],
  },
  {
    label: "Ownership",
    heading: "You own what you pay for",
    points: [
      "All designs, code and content we create for you transfer to you in full once the final invoice is paid.",
      "Repositories, hosting, domains and analytics live in accounts you own; we work in them as collaborators.",
      "Open-source libraries keep their own licences, and we tell you which ones we use.",
    ],
  },
  {
    label: "Contracts",
    heading: "Everything in writing",
    points: [
      "Every project starts with a signed agreement covering scope, price, timeline and ownership.",
      "Happy to sign your NDA before the first call.",
      "Agreements are governed by Kenyan law unless we agree otherwise; we're open to working under your jurisdiction's terms for larger engagements.",
    ],
  },
  {
    label: "Payments",
    heading: "Your currency, clear milestones",
    points: [
      "Invoices in USD, EUR, GBP or KES.",
      "Pay by international bank transfer, Wise or card.",
      "Typically 40% to start, 40% at the midpoint and 20% on launch. Smaller projects: 50/50.",
      "Fixed prices for agreed scope. Changes are quoted before they're built, never after.",
    ],
  },
  {
    label: "Data & privacy",
    heading: "Handled with care",
    points: [
      "We follow Kenya's Data Protection Act (2019) and build with GDPR in mind for EU and UK clients.",
      "We only access the data a project needs, and remove our access when the work ends.",
      "Data processing agreements available on request.",
    ],
  },
  {
    label: "Support",
    heading: "We don't disappear after launch",
    points: [
      "A reply within one business day, wherever you are.",
      "A 30-day warranty after launch: anything that doesn't work as agreed, we fix at no cost.",
      "Optional monthly care plans for updates, monitoring and improvements.",
    ],
  },
];

export const FAQS: Faq[] = [
  {
    q: "Isn't working with a studio in another country risky?",
    a: "The usual risks are slow communication, unclear ownership and surprise costs. We remove them with weekly working demos, a written agreement, fixed prices for agreed scope, and code that lives in your own accounts from day one.",
  },
  {
    q: "How do the time zones work in practice?",
    a: "Nairobi is UTC+3 all year. That means most of the working day with Europe and the Gulf, and early-morning overlap with the US East Coast. Where days don't overlap, you send feedback in your evening and wake up to the next update.",
  },
  {
    q: "What does a project cost?",
    a: "It depends on scope, so we price each project individually and in writing. Build a brief on the contact page and you'll get an instant timeline estimate and an honest read on fit before we talk.",
  },
  {
    q: "Can you work with our in-house team?",
    a: "Yes. We regularly work inside a client's repository, design system and tools, and hand over documentation so your team can carry on without us.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, before the first call if you'd like.",
  },
];
