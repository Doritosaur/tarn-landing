export type Plan = {
  name: string;
  /** [monthly, yearly] price per seat; null means custom */
  price: [number, number] | null;
  blurb: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Team",
    price: [49, 39],
    blurb: "For small teams proving the motion.",
    features: [
      "Ranked account lists",
      "Signal-based drafts",
      "One CRM connection",
      "Email support",
    ],
    cta: "Start with Team",
  },
  {
    name: "Scale",
    price: [129, 103],
    blurb: "For teams running outbound every week.",
    features: [
      "Everything in Team",
      "Live buying signals",
      "Shared account timelines",
      "Approved auto-send",
      "Slack alerts",
    ],
    cta: "Start with Scale",
    featured: true,
  },
  {
    name: "Enterprise",
    price: null,
    blurb: "For security reviews and large orgs.",
    features: [
      "Everything in Scale",
      "SSO and audit log",
      "Private data residency",
      "Dedicated onboarding",
      "Uptime SLA",
    ],
    cta: "Talk to us",
  },
];

/** A row is a group heading, or a feature with one value per plan: true, false or text. */
export type Row = { group: string } | { name: string; vals: (boolean | string)[] };

export const COMPARE: Row[] = [
  { group: "Discovery" },
  { name: "Ranked account lists", vals: [true, true, true] },
  { name: "Score explanations", vals: [true, true, true] },
  { name: "Custom weighting", vals: [false, true, true] },
  { group: "Signals and outreach" },
  { name: "Hiring and funding signals", vals: [true, true, true] },
  { name: "Website visit matching", vals: [false, true, true] },
  { name: "Approved auto-send", vals: [false, true, true] },
  { name: "Daily send limit per seat", vals: ["50", "200", "Custom"] },
  { group: "Platform" },
  { name: "CRM connections", vals: ["1", "2", "Unlimited"] },
  { name: "Slack alerts", vals: [false, true, true] },
  { name: "SSO and audit log", vals: [false, false, true] },
  { name: "Data residency", vals: [false, false, "US or EU"] },
  { name: "Support", vals: ["Email", "Priority", "Dedicated"] },
];

export const BILLING_FAQ: [string, string][] = [
  ["Is there a free trial?", "Yes. Fourteen days on Scale with your own data, no card needed."],
  ["What counts as a seat?", "Anyone who reviews drafts or owns accounts. Viewers are free."],
  [
    "Can I change plans later?",
    "Any time. Changes apply on your next billing date and unused time is credited.",
  ],
  [
    "Do you offer startup pricing?",
    "Teams under 10 people and under two years old get 50% off Team for a year.",
  ],
  [
    "How is my data handled if I leave?",
    "Export everything to CSV, then ask us to delete it. Deletion completes within 30 days.",
  ],
];
