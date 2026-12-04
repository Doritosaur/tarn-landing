import { SITE } from "@/lib/site";

const PAGES: [string, string, string][] = [
  [
    "Product",
    "/product",
    "Account discovery, live buying signals, reasoned outreach and account timelines.",
  ],
  ["Solutions", "/solutions", "How sales teams, revenue operations and founders use it."],
  ["Customers", "/customers", "Customer stories with real numbers."],
  ["Pricing", "/pricing", "Per-seat plans with unlimited accounts, plus billing FAQ."],
  ["Changelog", "/changelog", "Every release in plain words."],
  ["Newsletter", "/newsletter", "The Quiet Half, a newsletter on selling better."],
  ["About", "/about", "The team, the story and open roles."],
  ["Book a demo", "/demo", "Request a 30-minute walkthrough."],
];

/** llms.txt: a plain-text map of the site for AI agents (https://llmstxt.org). */
export function GET() {
  const body = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    `${SITE.name} studies your best deals, ranks every company that looks like them, watches for buying signals, and drafts outreach for a person to approve.`,
    "",
    "## Pages",
    "",
    ...PAGES.map(([title, path, desc]) => `- [${title}](${SITE.url}${path}): ${desc}`),
    "",
    "## Contact",
    "",
    `- ${SITE.email}`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
