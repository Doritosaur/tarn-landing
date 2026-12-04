import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** A T that dissolves into dither: solid at the top, loose pixels at the foot. */
const PIXELS = (() => {
  const out: [number, number][] = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 12; c++) out.push([c, r]);
  for (let r = 3; r < 12; r++) {
    for (let c = 4; c < 8; c++) {
      const solid = r <= 5;
      const checker = r <= 8 && (c + r) % 2 === 0;
      const sparse = r > 8 && c % 2 === 0 && r % 2 === 1;
      if (solid || checker || sparse) out.push([c, r]);
    }
  }
  return out;
})();

export function LogoMark({ className, invert }: { className?: string; invert?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      shapeRendering="crispEdges"
      className={cn("size-6 flex-none", className)}
    >
      <rect width="16" height="16" className={invert ? "fill-white" : "fill-azure"} />
      <g className={invert ? "fill-azure" : "fill-white"}>
        {PIXELS.map(([c, r]) => (
          <rect key={`${c}-${r}`} x={c + 2} y={r + 2} width="1" height="1" />
        ))}
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn("flex items-center gap-[9px] text-lg font-semibold tracking-tight", className)}
    >
      <LogoMark />
      {SITE.name}
    </span>
  );
}
