// Insights — short pieces on things the studio has actually built. Every claim
// should trace back to a project in lib/work-data.ts. Aim for one a month.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export interface Insight {
  slug: string;
  title: string;
  dek: string;
  date: string; // ISO date
  readMinutes: number;
  tags: string[];
  related: string[]; // case study slugs
  body: Block[];
}

export const insights: Insight[] = [
  {
    slug: "mpesa-checkout-that-doesnt-lose-orders",
    title: "M-Pesa checkout that doesn't lose orders",
    dek: "STK push is simple to start and easy to get wrong. Here's how we built a boutique's checkout so a slow callback, a dropped connection or a short payment never costs a sale — or a pair of shoes.",
    date: "2026-11-29",
    readMinutes: 6,
    tags: ["Payments", "M-Pesa", "E-commerce"],
    related: ["tanus-collection"],
    body: [
      {
        type: "p",
        text: "In Kenya, \"checkout\" mostly means M-Pesa. The customer taps Pay, their phone buzzes with a prompt from Safaricom, they enter their PIN, and the money moves. That flow — an STK push through Safaricom's Daraja API — is what we built for Tanus Collection, a Nairobi boutique selling apparel, shoes and fragrance.",
      },
      {
        type: "p",
        text: "The happy path takes an afternoon. The rest of the work is everything that happens when the happy path doesn't: the confirmation arrives late, arrives twice, never arrives, or confirms less money than the order was for. Each of those, handled badly, is a lost sale, an oversold product or an angry customer.",
      },
      { type: "h2", text: "1. Never trust the price the browser sends" },
      {
        type: "p",
        text: "When an order is placed, the server re-reads every price and every stock level from the database. Whatever the page showed — an old price from a cached tab, a quantity edited in developer tools — the order is built from what the shop actually has and actually charges.",
      },
      {
        type: "p",
        text: "The order is then saved as pending before any payment prompt goes out. That ordering matters: there is always a record to attach the payment to, even if everything after this point goes wrong.",
      },
      { type: "h2", text: "2. Make the confirmation count exactly once" },
      {
        type: "p",
        text: "Safaricom tells you a payment succeeded by calling your server back. Callbacks can be retried, so the same confirmation may arrive more than once. If marking an order paid and reducing stock were two separate steps, a retry could reduce stock twice — or a crash between them could leave a paid order with stock never reserved.",
      },
      {
        type: "p",
        text: "So both happen in a single database transaction that only takes effect once per order. The second copy of a callback finds the order already paid and does nothing. Every callback must also carry a secret token the shop checks, so nobody else can call that endpoint and mark an order paid.",
      },
      { type: "h2", text: "3. Don't wait forever for Safaricom" },
      {
        type: "p",
        text: "While the customer is looking at their phone, the checkout page quietly polls the order's status. Usually the callback lands within seconds. Sometimes it doesn't — network trouble, or during development when there's no public URL for Safaricom to call.",
      },
      {
        type: "p",
        text: "If no callback has arrived after 20 seconds, the server stops waiting and asks Daraja directly what happened to the payment. The customer gets an answer either way, instead of a spinner that never ends.",
      },
      { type: "h2", text: "4. Treat the edge cases as normal" },
      {
        type: "list",
        items: [
          "Underpaid? The callback reports the amount actually paid. If it's less than the order total, the order is marked failed, not paid.",
          "Wrong phone, cancelled prompt, insufficient balance? The customer can resend the prompt to the same number or a different one, without starting over.",
          "Testing without real money? A mock mode simulates the whole flow — prompt, wait, confirmation — so the shop could be built, reviewed and tested end to end before live Daraja keys existed.",
        ],
      },
      {
        type: "callout",
        text: "The test we use: what happens if this request arrives twice, arrives late, or never arrives? If any answer is \"the customer loses\" or \"the shop loses\", it isn't finished.",
      },
      { type: "h2", text: "Why this matters beyond Kenya" },
      {
        type: "p",
        text: "Mobile money is how much of the world pays. The same patterns — server-side pricing, one-time confirmation, an active fallback when a provider goes quiet — apply to any asynchronous payment: bank transfers, wallets, buy-now-pay-later. Get them right once and checkout stops being where sales go to die.",
      },
    ],
  },
  {
    slug: "building-for-patchy-data-and-modest-phones",
    title: "Building for patchy data and modest phones",
    dek: "Most of the world's next users are on a mid-range Android and a mobile connection that comes and goes. Designing for them first doesn't make a product worse anywhere else — it makes it better everywhere.",
    date: "2026-11-29",
    readMinutes: 5,
    tags: ["Performance", "Mobile", "Emerging markets"],
    related: ["kizazi", "county-supermarket", "turf-gong"],
    body: [
      {
        type: "p",
        text: "A lot of software is designed on a fast laptop on office Wi-Fi and tested, if at all, on the same. Then it ships to people on a three-year-old Android, on mobile data, in a matatu. In Nairobi that second person isn't an edge case. They're the customer.",
      },
      {
        type: "p",
        text: "Across our projects we start from the modest phone and the patchy connection, then add richness for devices that can take it. Here's what that looks like in practice.",
      },
      { type: "h2", text: "Ship the fallback in the same release" },
      {
        type: "p",
        text: "Kizazi, our family heritage platform, has a 3D \"family galaxy\" — relatives as stars, relationships as light. It's the kind of feature that looks wonderful in a demo and falls over on a cheap phone. So it has a rule written into the project: any immersive view ships with a usable, low-bandwidth alternative in the same release, not \"later\".",
      },
      {
        type: "p",
        text: "Before showing the galaxy, the app checks the device. No WebGL, a software renderer instead of a real GPU, or a reduced-motion preference, and the visitor gets a lightweight family tree built from plain HTML and CSS. Crucially, the 3D code is only downloaded when it's actually going to run, so phones that get the simple view never pay for the fancy one.",
      },
      { type: "h2", text: "Load only what's on screen" },
      {
        type: "p",
        text: "A family graph can hold thousands of people. Kizazi's rule is to never load the whole thing: start from one person and expand outward, fetching only the visible neighbourhood. The same idea applies to any big dataset — a catalogue, a feed, a dashboard. Fetch what the person can see, and let them pull for more.",
      },
      { type: "h2", text: "Assume the phone, assume the connection" },
      {
        type: "p",
        text: "For County Supermarket, most shoppers arrive on a phone, often on mobile data, wanting to know what's in store and which branch is open. Layouts were designed for the phone first, and the content is organised the way people actually ask: by department and by branch.",
      },
      { type: "h2", text: "Be an app when it helps" },
      {
        type: "p",
        text: "Turf Gong, a fantasy league for a weekly street-football group, is an installable web app with push notifications. No app-store download, no update prompts, and it reaches every phone in the group. For many products a well-built installable web app is the right first step before — or instead of — native apps.",
      },
      {
        type: "list",
        items: [
          "Decide the fallback before the feature, and ship both together.",
          "Detect capability, not device names — and respect reduced-motion settings.",
          "Load heavy code only when it will run.",
          "Fetch what's visible; stream the rest on demand.",
          "Test on a mid-range Android on mobile data, not only on your laptop.",
        ],
      },
      {
        type: "callout",
        text: "Designing for constraints isn't charity for \"low-end users\". The fast, focused product you get is the one everyone prefers — including the person on fibre.",
      },
    ],
  },
  {
    slug: "putting-ai-to-work-without-trusting-it-blindly",
    title: "Putting AI to work without trusting it blindly",
    dek: "Language models are useful exactly where the work is messy — reading old documents, turning notes into reports. That's also where they can quietly make things up. Here's how we let AI help without letting it decide.",
    date: "2026-11-29",
    readMinutes: 6,
    tags: ["AI", "Product design", "Data quality"],
    related: ["kizazi", "propertyos"],
    body: [
      {
        type: "p",
        text: "Two of our products lean on AI for real work. Kizazi reads photos of family documents and pulls out the people and relationships in them. PropertyOS turns a property manager's notes and records into a management report. In both, a wrong answer isn't a curiosity — it's a false fact in someone's family history, or a report telling an owner the generator is fine when nobody checked.",
      },
      {
        type: "p",
        text: "So we design these features on one principle: the AI proposes, the system checks, and people decide.",
      },
      { type: "h2", text: "Give the model a contract" },
      {
        type: "p",
        text: "Neither product accepts free-form text from the model. Kizazi asks for a strict JSON structure — people, relationships, a confidence score — and validates the response against a schema before anything goes near the family graph. Anything that doesn't fit is rejected, not \"best-guessed\" into the database.",
      },
      {
        type: "p",
        text: "PropertyOS goes further and asks the model for structured output directly: a report with a title, summary, sections, risks, recommendations and a list of what's missing, each piece typed and checked.",
      },
      { type: "h2", text: "Make uncertainty part of the data" },
      {
        type: "p",
        text: "The most important field in both systems is the one that says how sure we are. In Kizazi, every relationship carries a verification level — verified, likely, unverified or disputed — and the model is told to use \"verified\" only when the document states it explicitly. In PropertyOS, every report section is marked \"verified from records\", \"reported in notes\", \"needs verification\" or \"no data\", and lists the records it relied on.",
      },
      {
        type: "p",
        text: "That turns a model's guess into something a person can review. A \"likely\" parent can be confirmed by a relative. A \"needs verification\" generator reading tells the manager exactly what to go and check.",
      },
      { type: "h2", text: "Tell it what not to do" },
      {
        type: "list",
        items: [
          "Never invent data that isn't in the source.",
          "Separate what someone reported from what the records show.",
          "Don't treat the absence of a fault record as proof that equipment works.",
          "Flag contradictions and missing readings instead of smoothing them over.",
          "Draft only — don't create tasks or change records.",
        ],
      },
      {
        type: "p",
        text: "Those lines come almost word for word from the instructions our products give the model. They're unglamorous, and they do more for trustworthiness than any amount of model tuning.",
      },
      { type: "h2", text: "Keep people in charge of the record" },
      {
        type: "p",
        text: "In Kizazi, changes to a shared family tree go through suggestion, review and approval, with every revision kept. In PropertyOS, the AI only ever returns a draft: it is explicitly barred from creating tasks or changing records. The model never has the last word on anything that matters.",
      },
      {
        type: "callout",
        text: "A useful test for any AI feature: if the model is confidently wrong, who notices, and how? If the answer is \"nobody, until a customer does\", the feature isn't ready.",
      },
      { type: "h2", text: "The payoff" },
      {
        type: "p",
        text: "Designed this way, AI does what it's good at — reading messy inputs fast — while the product stays honest. Families get a head start on their tree without false certainties. Property managers get a first draft in minutes, with the gaps clearly marked. That's the bar we hold AI features to, for our products and for clients'.",
      },
    ],
  },
];

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
