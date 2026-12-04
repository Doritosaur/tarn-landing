import * as motion from "motion/react-client";

import { Dither } from "../dither";

type Props = {
  label: string;
  before: number;
  after: number;
  beforeText: string;
  afterText: string;
};

/** Two bars rising from a shared baseline: the number before and after, scaled to the larger. */
export function BeforeAfter({ label, before, after, beforeText, afterText }: Props) {
  const max = Math.max(before, after);
  const bars = [
    { name: "Before", value: before, text: beforeText, ink: "dark" as const, contrast: 1.3 },
    { name: "After", value: after, text: afterText, ink: "azure" as const, contrast: 2.3 },
  ];
  return (
    <div className="border-line bg-paper-2 flex h-[240px] flex-col border-b px-6 pt-4 pb-3">
      <span className="text-graphite text-xs">{label}</span>
      <div className="border-ink/30 flex flex-1 items-end justify-center gap-12 border-b pt-3">
        {bars.map((b, i) => (
          <div key={b.name} className="flex h-full w-[84px] flex-col justify-end">
            <b className="display mb-1 text-center text-[20px] tracking-[-0.04em]">{b.text}</b>
            <motion.div
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.2, ease: [0.2, 0.7, 0.2, 1] }}
              style={{ height: `${Math.max(4, (b.value / max) * 78)}%` }}
            >
              <Dither
                field="topo"
                ink={b.ink}
                cell={2}
                contrast={b.contrast}
                seed={i}
                className="bg-paper size-full"
              />
            </motion.div>
          </div>
        ))}
      </div>
      <div className="text-graphite flex justify-center gap-12 pt-2 text-[13px]">
        {bars.map((b) => (
          <span key={b.name} className="w-[84px] text-center">
            {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}
