import * as motion from "motion/react-client";

import { InfoCard } from "../infographics";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const ROWS: [string, number[]][] = [
  ["Northgate Freight", [4, 3, 2, 1, 0]],
  ["Corvid Health", [1, 4, 3, 2, 1]],
  ["Tessera Labs", [0, 1, 4, 3, 2]],
  ["Brightwell Energy", [0, 0, 2, 4, 3]],
  ["Arden & Pike", [0, 0, 0, 2, 3]],
];
/** Dot radius per priority level: the denser the dots, the sooner to act. */
const RADIUS = [0, 0.35, 0.65, 0.95, 1.3];

/** `delay` staggers the cell's entrance on scroll; omit it for a static cell (the legend). */
function Cell({ level, delay }: { level: number; delay?: number }) {
  const r = RADIUS[level];
  return (
    <motion.div
      aria-label={`Priority ${level} of 4`}
      initial={delay === undefined ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      style={{
        backgroundImage: `radial-gradient(circle at 1.5px 1.5px, #1c6bf0 ${r}px, transparent ${r + 0.4}px)`,
        backgroundSize: "3px 3px",
      }}
      className={`border-line h-9 border ${level === 4 ? "ring-azure ring-1 ring-inset" : ""}`}
    />
  );
}

/** A week of accounts by day. Dot density is priority, and the ringed cell is the best day to reach out. */
export function HeatGrid() {
  return (
    <InfoCard title="This week's plan" note="Denser means higher priority">
      <div className="mt-2 grid grid-cols-[minmax(110px,1.4fr)_repeat(5,1fr)] items-center gap-1">
        <span />
        {DAYS.map((d) => (
          <span key={d} className="text-graphite text-center font-mono text-xs">
            {d}
          </span>
        ))}
        {ROWS.map(([name, levels], row) => (
          <div key={name} className="contents">
            <span className="truncate pr-2 text-[13.5px]">{name}</span>
            {levels.map((level, i) => (
              <Cell key={DAYS[i]} level={level} delay={(row + i) * 0.06} />
            ))}
          </div>
        ))}
      </div>
      <div className="text-graphite mt-4 flex items-center gap-2 text-xs">
        Lower
        {RADIUS.map((_, level) => (
          <div key={level} className="w-6">
            <Cell level={level} />
          </div>
        ))}
        Higher
      </div>
    </InfoCard>
  );
}
