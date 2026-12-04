import * as motion from "motion/react-client";

import { InfoCard } from "../infographics";

type Event = { when: string; title: string; by: string; hot?: boolean };

const EVENTS: Event[] = [
  { when: "Mon 09:02", title: "New VP Sales joined", by: "Signal", hot: true },
  { when: "Tue 09:12", title: "Draft approved and sent", by: "Priya S." },
  { when: "Thu 10:48", title: "Reply: send over pricing", by: "Dana W.", hot: true },
  { when: "Thu 14:30", title: "Pricing sent, call proposed", by: "Priya S." },
  { when: "Fri 08:02", title: "Call booked for Monday", by: "Calendar", hot: true },
];

/** A vertical history of one account: who did what, and when. Events slide in as they scroll into view. */
export function AccountTimeline() {
  return (
    <InfoCard title="Tessera Labs" note="Account timeline">
      <ol className="border-ink/30 relative mt-2 ml-1.5 border-l border-dashed">
        {EVENTS.map((e, i) => (
          <motion.li
            key={e.when}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
            className="relative py-3 pl-7"
          >
            <i
              className={`absolute top-[22px] -left-[6px] h-[2px] w-3 ${e.hot ? "bg-azure" : "bg-ink"}`}
            />
            <div className="flex items-baseline justify-between gap-3">
              <b className="text-[14.5px] font-medium">{e.title}</b>
              <small className="text-graphite flex-none font-mono text-xs">{e.when}</small>
            </div>
            <span className="text-graphite text-[13px]">{e.by}</span>
          </motion.li>
        ))}
      </ol>
    </InfoCard>
  );
}
