import type { Ink } from "@/components/dither";
import type { FieldName } from "@/lib/dither/fields";

/** Rename the product here only. */
export const SITE = {
  name: "Tarn",
  email: "hello@tarn.so",
  /** Canonical origin. Override per environment with NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tarn.so",
  description:
    "Find the accounts that look like your best customers and run outreach until a meeting lands.",
  tagline:
    "Go-to-market that finds its own pipeline. Built for revenue teams who would rather talk to customers than maintain lists.",
} as const;

export type NavLink = { label: string; desc: string; href: string };
export type NavCol = { title: string; links: NavLink[] };
export type Promo = { field: FieldName; ink: Ink; title: string; text: string; href: string };
/** A top-level item. `cols` makes it a dropdown, with `promo` as the dithered tile on its right. */
export type NavItem = { label: string; href: string; cols?: NavCol[]; promo?: Promo };

export const NAV: NavItem[] = [
  {
    label: "Product",
    href: "/product",
    cols: [
      {
        title: "Platform",
        links: [
          {
            label: "Account discovery",
            desc: "Rank every company against your best wins",
            href: "/product#discovery",
          },
          {
            label: "Live signals",
            desc: "Hiring, funding and launches as they happen",
            href: "/product#signals",
          },
          {
            label: "Reasoned outreach",
            desc: "Drafts that name the reason they exist",
            href: "/product#outreach",
          },
          {
            label: "Account timeline",
            desc: "One history for every account",
            href: "/product#timeline",
          },
        ],
      },
      {
        title: "More",
        links: [
          {
            label: "Integrations",
            desc: "CRM, email, calendar and Slack",
            href: "/product#integrations",
          },
          {
            label: "Security and trust",
            desc: "SOC 2 Type II, read-first access",
            href: "/product#security",
          },
          { label: "Changelog", desc: "What we shipped, week by week", href: "/changelog" },
          { label: "Pricing", desc: "Per seat, unlimited accounts", href: "/pricing" },
        ],
      },
    ],
    promo: {
      field: "topo",
      ink: "azure",
      title: "Live buying signals",
      text: "New in version 2",
      href: "/changelog",
    },
  },
  {
    label: "Solutions",
    href: "/solutions",
    cols: [
      {
        title: "By team",
        links: [
          { label: "Sales teams", desc: "A ranked queue every Monday", href: "/solutions#sales" },
          {
            label: "Revenue operations",
            desc: "Clean data and fewer tools",
            href: "/solutions#revops",
          },
          {
            label: "Founders",
            desc: "Your first outbound motion, set up in a day",
            href: "/solutions#founders",
          },
        ],
      },
      {
        title: "By company stage",
        links: [
          { label: "Startups", desc: "Under 50 people", href: "/solutions#segments" },
          { label: "Mid-market", desc: "50 to 1,000 people", href: "/solutions#segments" },
          {
            label: "Enterprise",
            desc: "SSO, audit log, data residency",
            href: "/solutions#segments",
          },
        ],
      },
    ],
    promo: {
      field: "rings",
      ink: "dark",
      title: "Customer stories",
      text: "How teams book 3.4× more meetings",
      href: "/customers",
    },
  },
  {
    label: "Resources",
    href: "/newsletter",
    cols: [
      {
        title: "Learn",
        links: [
          { label: "Newsletter", desc: "Every other Thursday, six minutes", href: "/newsletter" },
          { label: "Customer stories", desc: "Numbers from real teams", href: "/customers" },
          { label: "Changelog", desc: "Every release, in plain words", href: "/changelog" },
        ],
      },
      {
        title: "Trust",
        links: [
          { label: "Security", desc: "How we protect your data", href: "/product#security" },
          {
            label: "Integrations",
            desc: "Two-way sync with your stack",
            href: "/product#integrations",
          },
          { label: "Pricing", desc: "Plans and billing questions", href: "/pricing" },
        ],
      },
    ],
    promo: {
      field: "waves",
      ink: "dark",
      title: "The Quiet Half",
      text: "Our newsletter on selling better",
      href: "/newsletter",
    },
  },
  {
    label: "Company",
    href: "/about",
    cols: [
      {
        title: "About us",
        links: [
          { label: "Our story", desc: "Why we are building this", href: "/about" },
          { label: "Careers", desc: "Five open roles", href: "/about#careers" },
          { label: "Contact", desc: "Talk to a person", href: "/demo" },
        ],
      },
      {
        title: "Proof",
        links: [
          { label: "Customers", desc: "Teams that stopped guessing", href: "/customers" },
          { label: "Security", desc: "How we handle your data", href: "/product#security" },
          { label: "Changelog", desc: "Shipped every two weeks", href: "/changelog" },
        ],
      },
    ],
    promo: {
      field: "clouds",
      ink: "dark",
      title: "We raised a Series A",
      text: "$23M to bring signals to every plan",
      href: "/about",
    },
  },
  { label: "Customers", href: "/customers" },
  { label: "Pricing", href: "/pricing" },
];

export const FOOTER = [
  {
    title: "Product",
    links: [
      ["Overview", "/product"],
      ["Signals", "/product#signals"],
      ["Integrations", "/product#integrations"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Careers", "/about#careers"],
      ["Customers", "/customers"],
      ["Contact", "/demo"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Newsletter", "/newsletter"],
      ["Solutions", "/solutions"],
      ["Changelog", "/changelog"],
      ["Security", "/product#security"],
    ],
  },
] as const;
