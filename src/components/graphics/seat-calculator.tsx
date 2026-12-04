"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

import { PLANS } from "@/content/pricing";
import { useBilling } from "@/store/billing";

import { Dither } from "../dither";

const PRICED = PLANS.filter((p) => p.price);

/** Pick a team size and see what each plan costs per month, drawn as dithered bars. */
export function SeatCalculator() {
  const [seats, setSeats] = useState(12);
  const ref = useRef<HTMLDivElement>(null);
  // Bars start empty and fill once, when the calculator scrolls into view.
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const yearly = useBilling((s) => s.yearly);
  const totals = PRICED.map((p) => ({
    name: p.name,
    cost: (p.price?.[yearly ? 1 : 0] ?? 0) * seats,
  }));
  const max = Math.max(...totals.map((t) => t.cost));

  return (
    <div className="pad mt-9 grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-center">
      <div>
        <label htmlFor="seats" className="text-graphite text-sm">
          Seats on your team
        </label>
        <div className="display mt-1 text-[56px] tracking-[-0.05em]">{seats}</div>
        <input
          id="seats"
          type="range"
          min={1}
          max={100}
          value={seats}
          onChange={(e) => setSeats(Number(e.target.value))}
          className="accent-azure mt-3 w-full"
        />
        <p className="text-graphite mt-2 text-[13px]">
          Per month, billed {yearly ? "yearly" : "monthly"}. Viewers are free.
        </p>
      </div>
      <div ref={ref} className="grid gap-5">
        {totals.map((t, i) => (
          <div key={t.name}>
            <div className="mb-1.5 flex justify-between">
              <span className="text-[15px] font-medium">{t.name}</span>
              <b className="font-mono text-[15px] font-medium tabular-nums">
                ${t.cost.toLocaleString("en-US")}
              </b>
            </div>
            <div className="h-6 bg-[#f0f0ed]">
              <motion.div
                initial={{ clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: `inset(0 ${seen ? 100 - (t.cost / max) * 100 : 100}% 0 0)` }}
                transition={{ type: "spring", stiffness: 160, damping: 24 }}
                className="size-full"
              >
                <Dither
                  field="hbar"
                  ink={i === 1 ? "azure" : "dark"}
                  cell={2}
                  contrast={1.6}
                  className="size-full"
                />
              </motion.div>
            </div>
          </div>
        ))}
        <p className="text-graphite text-[13px]">
          More than 50 seats? Enterprise pricing is custom.
        </p>
      </div>
    </div>
  );
}
