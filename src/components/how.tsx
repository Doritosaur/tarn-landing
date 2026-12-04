import { Metrics } from "./blocks";

const STEPS: [string, string][] = [
  [
    "Connect your CRM",
    "Read your deal history. Nothing is written to a record without your approval.",
  ],
  [
    "Review your ideal accounts",
    "Get a ranked list with the reason each company made it, and remove any you disagree with.",
  ],
  [
    "Approve the outreach",
    "Read each draft, edit it, and send. Or let it send what you have already approved.",
  ],
  [
    "Take the meetings",
    "Replies and booked calls land in your calendar and on the account timeline.",
  ],
];

const METRICS: [string, string, string][] = [
  ["3.4", "×", "more qualified meetings per rep"],
  ["11", " min", "from CRM connection to first ranked list"],
  ["62", "%", "of replies come from accounts reps had not considered"],
  ["0", "", "records changed without a person approving"],
];

export function How() {
  return (
    <>
      <section id="how" className="border-line scroll-mt-16 border-t">
        <div className="pad pt-[clamp(56px,8vw,96px)]">
          <h2 className="display max-w-[640px] text-[clamp(26px,3.8vw,40px)]">
            Live in an afternoon, not a quarter.
          </h2>
        </div>
        <ol className="border-line mt-[clamp(40px,6vw,72px)] grid border-t sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li
              key={title}
              className="border-line flex flex-col gap-3 border-b p-[clamp(24px,3vw,36px)] lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <span className="text-azure font-mono text-sm">{i + 1}</span>
              <h3 className="text-[17px] font-medium tracking-tight">{title}</h3>
              <p className="text-graphite text-[15px]">{text}</p>
            </li>
          ))}
        </ol>
      </section>
      <Metrics items={METRICS} label="Results" />
    </>
  );
}
