import { SITE } from "@/lib/site";

import { faqJsonLd, JsonLd } from "./json-ld";

export const HOME_FAQ: [string, string][] = [
  [
    "Does it send emails on its own?",
    "Only what you have approved. You choose per campaign whether drafts wait for review or send automatically.",
  ],
  ["Which CRMs do you support?", "Salesforce and HubSpot today. Attio and Pipedrive are next."],
  [
    "Where do the buying signals come from?",
    "Public sources such as job posts, funding news and product launches, plus the activity already in your CRM.",
  ],
  [
    "Can I export my data?",
    "Yes. Lists, drafts and timelines export to CSV at any time, on every plan.",
  ],
];

type Props = { title?: string; items: [string, string][] };

export function Faq({ title = "Questions we hear first.", items }: Props) {
  return (
    <section id="faq" className="border-line grid scroll-mt-16 border-t md:grid-cols-[1fr_1.4fr]">
      <JsonLd data={faqJsonLd(items)} />
      <div className="pad border-line pt-[clamp(56px,8vw,96px)] pb-14 md:border-r">
        <h2 className="display max-w-[640px] text-[clamp(26px,3.8vw,40px)]">{title}</h2>
        <p className="text-graphite mt-4">
          Anything else? Write to{" "}
          <a href={`mailto:${SITE.email}`} className="text-ink underline underline-offset-2">
            {SITE.email}
          </a>
          .
        </p>
      </div>
      <div className="pt-[clamp(40px,6vw,64px)]">
        {items.map(([q, a]) => (
          <details
            key={q}
            className="group pad border-line border-b first:border-t last:border-b-0"
          >
            <summary className="flex cursor-pointer list-none justify-between gap-5 py-[22px] font-medium tracking-tight [&::-webkit-details-marker]:hidden">
              {q}
              <span
                aria-hidden
                className="text-azure font-mono transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-graphite max-w-[520px] pb-6 text-[15px]">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
