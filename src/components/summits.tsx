"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";

import { mountainPeaks, type Peak } from "@/lib/dither/fields";
import { clamp } from "@/lib/dither/noise";

import { Dither } from "./dither";

type Flag = {
  id: number;
  name: string;
  why: string;
  score: number;
  x: number;
  y: number;
  layer: number;
};

const ACCOUNTS: [string, string][] = [
  ["Northgate Freight", "Hiring 6 SDRs"],
  ["Corvid Health", "Raised $38M Series B"],
  ["Tessera Labs", "New VP Sales"],
  ["Brightwell Energy", "Switched CRM"],
  ["Arden & Pike", "Opened Berlin office"],
  ["Mosaic Payments", "Pricing page, 4 visits"],
  ["Halcyon Foods", "Hiring a RevOps lead"],
  ["Orrin Systems", "Launched a new product"],
];

/** Keeps each label on the peak it was planted on as the range drifts. */
const track = (flags: Flag[], peaks: Peak[]) => {
  const used = new Set<Peak>();
  return flags.flatMap((f) => {
    const best = peaks
      .filter((p) => p.layer === f.layer && !used.has(p) && Math.abs(p.x - f.x) < 0.03)
      .sort((p, q) => Math.abs(p.x - f.x) - Math.abs(q.x - f.x))[0];
    if (!best || best.x <= 0.05 || best.x >= 0.95) return [];
    used.add(best);
    return [{ ...f, x: best.x, y: best.y }];
  });
};

/** A dithered mountain range where every high peak carries a ranked account. */
export function Summits({ className }: { className?: string }) {
  const [flags, setFlags] = useState<Flag[]>([]);
  const next = useRef(0);

  const onFrame = useCallback((aspect: number, t: number) => {
    const small = window.innerWidth < 700;
    const max = small ? 3 : 5;
    const gap = small ? 0.3 : 0.13;
    const peaks = mountainPeaks(aspect, t);
    setFlags((prev) => {
      const kept = track(prev, peaks);
      const taken = new Set(kept.map((f) => f.layer * 10 + Math.round(f.x * 1000)));
      const fresh = peaks
        .filter(
          (p) =>
            p.x > 0.07 &&
            p.x < 0.93 &&
            p.y > 0.1 &&
            !taken.has(p.layer * 10 + Math.round(p.x * 1000)),
        )
        .sort((p, q) => p.y - q.y);
      for (const p of fresh) {
        if (kept.length >= max || kept.some((f) => Math.abs(f.x - p.x) < gap)) continue;
        const id = next.current++;
        const [name, why] = ACCOUNTS[id % ACCOUNTS.length];
        const score = clamp(Math.round(97 - (p.y - 0.22) * 85), 70, 98);
        kept.push({ id, name, why, score, x: p.x, y: p.y, layer: p.layer });
      }
      return kept;
    });
  }, []);

  const top = flags.reduce<Flag | null>((a, f) => (!a || f.y < a.y ? f : a), null);

  return (
    <Dither
      field="mountains"
      cell={2}
      contrast={1.45}
      animate
      onFrame={onFrame}
      className={className}
    >
      <div
        role="img"
        aria-label="Mountain range where each peak is a ranked account"
        className="absolute inset-0"
      >
        <AnimatePresence>
          {flags.map((f) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              style={{ left: `${f.x * 100}%`, top: `${f.y * 100}%` }}
              className="group absolute size-0 hover:z-10"
            >
              <Link
                href="/demo"
                aria-label={`${f.name}, fit ${f.score}. ${f.why}`}
                className={`bg-paper absolute bottom-[9px] left-0 flex -translate-x-1/2 items-center gap-2 border px-[9px] py-0.5 text-xs leading-[1.6] whitespace-nowrap shadow-[0_6px_16px_-8px_rgb(20_20_20/.35)] ${
                  f === top ? "border-azure-line ring-azure/15 ring-[3px]" : "border-line"
                }`}
              >
                <b className="font-medium">{f.name}</b>
                <em className="text-azure font-mono not-italic">{f.score}</em>
                <span className="bg-ink pointer-events-none absolute bottom-[27px] left-1/2 -translate-x-1/2 translate-y-[3px] px-2 text-xs text-white opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
                  {f.why}
                </span>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Dither>
  );
}
