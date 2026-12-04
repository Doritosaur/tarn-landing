import * as motion from "motion/react-client";

import { Dither } from "../dither";
import { InfoCard } from "../infographics";

/** Task, start and end in minutes. */
const TASKS: [string, number, number][] = [
  ["Connect HubSpot", 0, 2],
  ["Pick 10 best customers", 2, 7],
  ["Review the first 40 accounts", 7, 27],
  ["Send your first 10 drafts", 27, 35],
];
const END = 35;
const TICKS = [0, 10, 20, 30];

/** Day one as a schedule: how long each setup step takes, laid end to end. */
export function Gantt() {
  return (
    <InfoCard title="Day one" note="About 35 minutes of work">
      <div className="mt-3 grid gap-3.5">
        {TASKS.map(([name, start, end], i) => (
          <div key={name}>
            <div className="mb-1 flex justify-between text-[13.5px]">
              <span>{name}</span>
              <small className="text-graphite font-mono text-xs">{end - start} min</small>
            </div>
            <div className="relative h-4 bg-[#f0f0ed]">
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                style={{
                  left: `${(start / END) * 100}%`,
                  width: `${((end - start) / END) * 100}%`,
                }}
                className="absolute inset-y-0"
              >
                <Dither
                  field="hbar"
                  ink={i === TASKS.length - 1 ? "azure" : "dark"}
                  cell={2}
                  contrast={1.6}
                  className="size-full"
                />
              </motion.div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-line relative mt-4 h-5 border-t">
        {TICKS.map((t) => (
          <span
            key={t}
            style={{ left: `${(t / END) * 100}%` }}
            className="text-graphite absolute top-1 font-mono text-[11px]"
          >
            {t}m
          </span>
        ))}
      </div>
    </InfoCard>
  );
}
