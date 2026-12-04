import * as motion from "motion/react-client";

import type { FieldName } from "@/lib/dither/fields";

import { Dither, type Ink } from "../dither";
import { InfoCard } from "../infographics";

type Part = { name: string; pts: number; field: FieldName; ink: Ink };

const PARTS: Part[] = [
  { name: "Industry match", pts: 22, field: "topo", ink: "azure" },
  { name: "Company size", pts: 18, field: "waves", ink: "dark" },
  { name: "Tech stack", pts: 16, field: "rings", ink: "azure" },
  { name: "Funding stage", pts: 15, field: "arcs", ink: "dark" },
  { name: "Hiring signal", pts: 14, field: "hbar", ink: "azure" },
  { name: "Region", pts: 9, field: "blob", ink: "dark" },
];

/** One score split into the attributes behind it, each drawn in its own dither texture. */
export function ScoreBreakdown() {
  const total = PARTS.reduce((sum, p) => sum + p.pts, 0);
  return (
    <InfoCard title="Why Northgate Freight scored 94" note="Points by attribute">
      <div className="display py-3 text-[40px] tracking-[-0.05em]">
        {total}
        <small className="text-graphite font-sans text-sm tracking-normal"> / 100</small>
      </div>
      <div className="flex h-12 gap-px bg-[#f0f0ed]">
        {PARTS.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            whileInView={{ clipPath: "inset(0 0% 0 0)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            style={{ width: `${p.pts}%` }}
          >
            <Dither
              field={p.field}
              ink={p.ink}
              cell={2}
              contrast={1.9}
              seed={i}
              className="size-full"
            />
          </motion.div>
        ))}
      </div>
      <ul className="mt-5 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
        {PARTS.map((p, i) => (
          <li key={p.name} className="flex items-center gap-3 text-[14px]">
            <Dither
              field={p.field}
              ink={p.ink}
              cell={2}
              contrast={1.9}
              seed={i}
              className="border-line size-[18px] flex-none border"
            />
            <span className="flex-1">{p.name}</span>
            <em className="font-mono text-[13px] not-italic">+{p.pts}</em>
          </li>
        ))}
      </ul>
    </InfoCard>
  );
}
