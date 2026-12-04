"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { InfoCard } from "../infographics";

type Signal = { text: string; note: string; hot?: boolean };

const FEED: Signal[] = [
  { text: "Corvid Health raised a $38M Series B", note: "Owner Priya S. notified", hot: true },
  { text: "Northgate Freight posted 6 SDR roles", note: "Owner Jamal M. notified", hot: true },
  { text: "Brightwell Energy visited pricing 4×", note: "Matched by company domain" },
  { text: "Tessera Labs hired a new VP Sales", note: "Owner Dana L. notified", hot: true },
  { text: "Arden & Pike opened a Berlin office", note: "Routed to the EMEA queue" },
  { text: "Mosaic Payments changed CRM", note: "Flagged for RevOps review" },
  { text: "Halcyon Foods is hiring a RevOps lead", note: "Owner Sam K. notified", hot: true },
  { text: "Orrin Systems launched a new product", note: "Draft ready for review" },
];
const AGES = ["just now", "3m", "9m", "21m"];

/** Signals arrive at the top of the feed every few seconds and push older ones down. */
export function SignalStream() {
  const next = useRef(4);
  const [items, setItems] = useState(() => FEED.slice(0, 4).map((signal, id) => ({ id, signal })));

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      const id = next.current++;
      setItems((prev) => [{ id, signal: FEED[id % FEED.length] }, ...prev].slice(0, 4));
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <InfoCard title="Signals today" note="Updated within the hour">
      {/* Fixed height + clipped: the exiting 5th row would otherwise grow the card and shift the neighbouring column. */}
      <ul className="h-[300px] overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map(({ id, signal }, i) => (
            <motion.li
              key={id}
              layout
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="border-line flex items-start gap-3 border-b py-3.5 last:border-b-0"
            >
              <i
                className={`mt-[11px] h-[2px] w-3 flex-none ${signal.hot ? "bg-azure" : "bg-ink/50"}`}
              />
              <div className="min-w-0 flex-1">
                <b className="block text-[14.5px] font-medium">{signal.text}</b>
                <span className="text-graphite text-[13px]">{signal.note}</span>
              </div>
              <small className="text-graphite flex-none font-mono text-xs">{AGES[i]}</small>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </InfoCard>
  );
}
