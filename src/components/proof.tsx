import Image from "next/image";

import { Dither } from "./dither";

const LOGOS = [
  "font-semibold",
  "font-mono text-[19px] font-medium",
  "text-2xl font-light",
  "text-[19px] font-semibold tracking-wide uppercase",
  "font-medium italic",
];
const NAMES = ["halden", "[quorum]", "ferrous", "ATLAS ROW", "Lumen&Co"];

export function Logos() {
  return (
    <section className="pad py-9 text-center">
      <p className="text-graphite text-sm">Trusted by revenue teams building serious companies</p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-[clamp(24px,5vw,56px)] gap-y-5 text-[#9a9a96]">
        {NAMES.map((n, i) => (
          <span key={n} className={`text-[22px] tracking-tight whitespace-nowrap ${LOGOS[i]}`}>
            {n}
          </span>
        ))}
      </div>
    </section>
  );
}

/** [name, file in /public/logos]. Marks from Simple Icons and SVGL; they belong to their owners. */
const TOOLS: [string, string][] = [
  ["Salesforce", "salesforce"],
  ["HubSpot", "hubspot"],
  ["Gmail", "gmail"],
  ["Outlook", "microsoftoutlook"],
  ["Slack", "slack"],
  ["Google Calendar", "googlecalendar"],
  ["Attio", "attio"],
  ["Pipedrive", "pipedrive"],
];

type IntProps = { title?: string; text?: string };

export function Integrations({
  title = "Works with the tools your team already lives in.",
  text = "Connect once. Everything stays in sync both ways.",
}: IntProps) {
  return (
    <section id="integrations" className="border-line scroll-mt-16 border-t">
      <div className="pad pt-[clamp(56px,8vw,96px)] text-center">
        <h2 className="display mx-auto max-w-[640px] text-[clamp(26px,3.8vw,40px)]">{title}</h2>
        <p className="text-graphite mx-auto mt-4 max-w-[500px]">{text}</p>
      </div>
      <div className="border-line mt-[clamp(36px,5vw,56px)] grid grid-cols-2 border-t lg:grid-cols-4">
        {TOOLS.map(([name, logo]) => (
          <div
            key={name}
            className="border-line group flex items-center gap-3.5 border-r border-b px-6 py-[22px] text-[15px] even:border-r-0 lg:even:border-r lg:nth-[4n]:border-r-0"
          >
            <Image
              src={`/logos/${logo}.svg`}
              alt=""
              width={22}
              height={22}
              unoptimized
              className="h-[22px] w-[22px] object-contain opacity-60 grayscale transition group-hover:opacity-100"
            />
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Quote() {
  return (
    <section className="grid md:grid-cols-[1.3fr_1fr]">
      <blockquote className="border-line flex flex-col justify-between gap-10 p-[clamp(40px,6vw,72px)_clamp(20px,5vw,56px)] md:border-r">
        <q className="display text-[clamp(20px,2.6vw,28px)] leading-[1.35] tracking-[-0.035em] [quotes:none]">
          We stopped arguing about which accounts to chase. The list showed up with reasons
          attached, and our reps trusted it by the second week.
        </q>
        <cite className="text-graphite text-sm not-italic">
          <b className="text-ink mr-2 font-medium">Maya Okafor</b>VP Revenue, Halden
        </cite>
      </blockquote>
      <Dither
        field="sphere"
        cell={3}
        contrast={1.5}
        ink="azure"
        className="border-line min-h-[320px] border-t md:border-t-0"
      />
    </section>
  );
}
