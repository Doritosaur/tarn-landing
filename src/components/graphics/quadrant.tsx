"use client";

import { motion } from "motion/react";

import { Dither } from "../dither";
import { InfoCard } from "../infographics";

type Pt = { x: number; y: number; name: string; why: string; hot?: boolean; left?: boolean };

/** x: timing (later to sooner), y: distance from the top (better fit sits higher). */
const POINTS: Pt[] = [
  { x: 78, y: 26, name: "Corvid Health", why: "Series B", hot: true, left: true },
  { x: 60, y: 44, name: "Northgate", why: "hiring 6 SDRs", hot: true, left: true },
  { x: 92, y: 58, name: "Tessera Labs", why: "new VP Sales", left: true },
  { x: 22, y: 20, name: "Brightwell", why: "pricing page 4×" },
  { x: 46, y: 74, name: "Arden & Pike", why: "Berlin office" },
  { x: 10, y: 88, name: "Mosaic", why: "no signal" },
];

/** Every account placed by fit and timing. The top-right corner is where to start. */
export function Quadrant() {
  return (
    <InfoCard title="Fit vs timing" note="Top right means act now">
      <Dither
        field="corner"
        ink="azure"
        cell={2}
        contrast={1.25}
        className="border-line mt-1.5 min-h-[300px] flex-1 border"
      >
        <i className="border-ink/25 absolute inset-y-0 left-1/2 border-l border-dashed" />
        <i className="border-ink/25 absolute inset-x-0 top-1/2 border-t border-dashed" />
        <span className="text-graphite absolute top-2 left-2 text-[11.5px]">Best fit</span>
        <span className="bg-azure absolute top-2 right-2 px-2 py-0.5 text-xs text-white">
          Act now
        </span>
        {POINTS.map((p, i) => (
          <div
            key={p.name}
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 320, damping: 18 }}
            >
              {p.hot && (
                <span
                  aria-hidden
                  className="bg-azure/40 absolute inset-0 animate-ping motion-reduce:hidden"
                />
              )}
              <i className={`relative block size-[10px] ${p.hot ? "bg-azure" : "bg-ink"}`} />
              <span
                title={p.why}
                className={`border-line bg-paper absolute top-1/2 -translate-y-1/2 border px-2 text-xs leading-[1.6] whitespace-nowrap ${p.left ? "right-[16px]" : "left-[16px]"}`}
              >
                <b className="font-medium">{p.name}</b>
              </span>
            </motion.div>
          </div>
        ))}
      </Dither>
      <div className="text-graphite mt-2 flex justify-between text-xs">
        <span>Later</span>
        <span>Timing</span>
        <span>Sooner</span>
      </div>
    </InfoCard>
  );
}
