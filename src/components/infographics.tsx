"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { Dither } from "./dither";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function InfoCard({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-center p-[clamp(22px,3.4vw,40px)]">
      <div className="border-line mb-2 flex items-baseline justify-between gap-3 border-b pb-3">
        <b className="text-[14.5px] font-medium">{title}</b>
        <span className="text-graphite text-[12.5px]">{note}</span>
      </div>
      {children}
    </div>
  );
}

const RANKING: [string, number][] = [
  ["Northgate Freight", 94],
  ["Corvid Health", 91],
  ["Tessera Labs", 88],
  ["Brightwell Energy", 85],
  ["Arden & Pike", 82],
  ["Mosaic Payments", 79],
];

/** Bars that draw in once, left to right, filled with a dither ramp. */
export function RankBars() {
  return (
    <InfoCard title="Ideal-fit ranking" note="Fit score, 0 to 100">
      {RANKING.map(([name, score], i) => (
        <div
          key={name}
          className="grid grid-cols-[104px_1fr_26px] items-center gap-3 py-[7px] text-[13.5px] sm:grid-cols-[130px_1fr_28px]"
        >
          <span className="truncate">{name}</span>
          <div className="h-4 bg-[#f0f0ed]">
            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.08, ease }}
              style={{ width: `${score}%` }}
              className="h-full"
            >
              <Dither
                field="hbar"
                cell={2}
                contrast={1.5}
                ink={i === 0 ? "azure" : "dark"}
                className="size-full"
              />
            </motion.div>
          </div>
          <em className="text-right font-mono text-[13px] not-italic">{score}</em>
        </div>
      ))}
      <p className="text-graphite pt-2.5 text-[12.5px]">+ 2,094,310 more companies</p>
    </InfoCard>
  );
}

const MARKS: [number, string, string][] = [
  [8, "Signal", "New VP Sales"],
  [30, "Draft", "Approved"],
  [54, "Reply", "Asks for pricing"],
  [76, "Booked", "Mon 10:30"],
];

export function EngagementChart() {
  return (
    <InfoCard title="Tessera Labs" note="Engagement over seven days">
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease }}
        className="mt-1.5 flex min-h-[250px] flex-1 flex-col"
      >
        <Dither
          field="area"
          cell={2}
          contrast={1.5}
          ink="azure"
          className="border-line min-h-[250px] flex-1 border"
        >
          {MARKS.map(([x, title, note], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.2 }}
              style={{ left: `${x}%` }}
              className="border-ink/40 absolute inset-y-0 border-l border-dashed"
            >
              <b className="bg-paper absolute top-2 left-1.5 px-1 text-xs leading-normal font-medium">
                {title}
              </b>
              <span className="bg-paper text-graphite absolute top-7 left-1.5 px-1 text-[11.5px] leading-normal whitespace-nowrap">
                {note}
              </span>
            </motion.div>
          ))}
        </Dither>
      </motion.div>
    </InfoCard>
  );
}
