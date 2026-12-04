"use client";

import { useEffect, useState } from "react";

type Stat = { label: string; value: number | string; step?: number; everyMs?: number };

const STATS: Stat[] = [
  { label: "companies scored", value: 2104318, step: 37, everyMs: 2000 },
  { label: "signals caught today", value: 1284, step: 1, everyMs: 2500 },
  { label: "meetings booked this week", value: 311, step: 1, everyMs: 6000 },
  { label: "from CRM connect to ranked list", value: "11 min" },
];

function Counter({ stat }: { stat: Stat }) {
  const [n, setN] = useState(typeof stat.value === "number" ? stat.value : 0);

  useEffect(() => {
    if (typeof stat.value !== "number" || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const id = setInterval(
      () => setN((v) => v + Math.ceil(Math.random() * (stat.step ?? 1))),
      stat.everyMs,
    );
    return () => clearInterval(id);
  }, [stat]);

  return <>{typeof stat.value === "number" ? n.toLocaleString("en-US") : stat.value}</>;
}

export function LiveStats() {
  return (
    <section
      aria-label="Live platform numbers"
      className="pad border-line grid grid-cols-2 border-b md:grid-cols-4"
    >
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className="border-line flex flex-col gap-1 py-5 pl-4 not-first:border-l max-md:nth-[3]:border-l-0 max-md:nth-[n+3]:border-t md:pl-6 md:first:pl-0"
        >
          <b className="font-mono text-[clamp(20px,2.4vw,28px)] font-medium tracking-tight tabular-nums">
            {i === 0 && (
              <i className="bg-azure mr-2.5 inline-block size-[7px] animate-pulse align-middle" />
            )}
            <Counter stat={s} />
          </b>
          <span className="text-graphite text-[13px]">{s.label}</span>
        </div>
      ))}
    </section>
  );
}
