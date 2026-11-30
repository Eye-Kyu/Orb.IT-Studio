// Privacy & cookies notice, shown on /privacy.
//
// What the site actually does today (checked Nov 2026): it sets no cookies,
// runs no analytics, ads or tracking scripts, and stores one preference in
// the browser (the light/dark theme). That's why there is no consent banner:
// a strictly functional preference doesn't need consent under GDPR, UK GDPR
// or Kenya's Data Protection Act 2019.
//
// If analytics, marketing pixels or any non-essential cookies are ever added,
// a consent banner becomes REQUIRED, and this notice must be updated.
//
// DRAFT — CONFIRM: the retention period below.

export const LAST_UPDATED = "2026-11-30";

export interface PrivacySection {
  label: string;
  heading: string;
  points: string[];
}

export const SHORT_VERSION =
  "No tracking cookies, no analytics, no ads. We only use what you send us to reply to you.";

export const SECTIONS: PrivacySection[] = [
  {
    label: "Cookies & storage",
    heading: "One setting, no tracking",
    points: [
      "This site sets no cookies and runs no analytics, advertising or tracking scripts.",
      "Your browser remembers one setting, light or dark mode, in its local storage. It never leaves your device and you can clear it at any time in your browser settings.",
      "If you book a call, Cal.com opens in a window on this page and may set its own cookies, under Cal.com's privacy policy (cal.com/privacy).",
      "Links to LinkedIn, Instagram, TikTok and GitHub take you to those sites, which have their own policies.",
    ],
  },
  {
    label: "The contact form",
    heading: "What you send, and why",
    points: [
      "What we receive: your name, email, company, how you heard about us, your message, the services, budget and timeline you pick, whether you'd prefer a call, and your time zone.",
      "We use it only to reply to you and plan the work you asked about. We never sell it or use it for marketing lists.",
      "It reaches us by email through Resend, our email provider. You also get a copy of your brief by email.",
      "Your IP address is held briefly in memory to stop spam. It isn't stored.",
    ],
  },
  {
    label: "How long",
    heading: "Kept only as long as needed",
    points: [
      "Enquiries are kept for 24 months, unless you become a client, in which case they're kept for the length of the work and the records the law requires.",
      "Ask us at any time and we'll delete your enquiry sooner.",
    ],
  },
  {
    label: "Hosting",
    heading: "Where the site runs",
    points: [
      "The site is hosted by Netlify, which keeps standard server logs (such as IP address and pages requested) to run and secure the service.",
    ],
  },
  {
    label: "Your rights",
    heading: "Ask, correct, delete",
    points: [
      "Under Kenya's Data Protection Act 2019, and the GDPR and UK GDPR where they apply, you can ask what we hold about you, correct it, have it deleted, or object to how we use it.",
      "Email hello@studiomizani.com and we'll respond promptly, and always within the time the law requires.",
      "In Kenya you can also complain to the Office of the Data Protection Commissioner.",
    ],
  },
];
