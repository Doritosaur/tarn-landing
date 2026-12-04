"use client";

import { type ReactNode, useEffect, useRef } from "react";

import { type FieldName, fields } from "@/lib/dither/fields";
import { BAYER, clamp } from "@/lib/dither/noise";
import { cn } from "@/lib/utils";

const INKS = {
  dark: [20, 20, 20],
  light: [240, 240, 236],
  azure: [28, 107, 240],
  pale: [190, 215, 255],
} as const;

export type Ink = keyof typeof INKS;

type Props = {
  field: FieldName;
  /** screen pixels per dither cell */
  cell?: number;
  ink?: Ink;
  contrast?: number;
  animate?: boolean;
  seed?: number;
  /** called after every draw with the aspect ratio and field time */
  onFrame?: (aspect: number, t: number) => void;
  className?: string;
  children?: ReactNode;
};

/** Thresholds a field against the Bayer matrix: ink where it is dark, transparent elsewhere. */
function paint(
  img: ImageData,
  sample: (x: number, y: number) => number,
  [r, g, b]: readonly number[],
  contrast: number,
) {
  const { width: w, height: h, data } = img;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const v = clamp((sample(i / w, j / h) - 0.5) * contrast + 0.5);
      const k = (j * w + i) * 4;
      data[k] = r;
      data[k + 1] = g;
      data[k + 2] = b;
      data[k + 3] = v < BAYER[(j & 7) * 8 + (i & 7)] ? 255 : 0;
    }
  }
}

/** Renders a procedural field to a low-res canvas through an 8x8 Bayer threshold. */
export function Dither({
  field,
  cell = 3,
  ink = "dark",
  contrast = 1.5,
  animate = false,
  seed = 0,
  onFrame,
  className,
  children,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef(onFrame);

  useEffect(() => {
    frame.current = onFrame;
  }, [onFrame]);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;

    const fn = fields[field];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = false;
    let raf = 0;
    let last = 0;
    let img: ImageData | null = null;

    const draw = (time: number) => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      const w = Math.max(2, Math.round(width / cell));
      const h = Math.max(2, Math.round(height / cell));
      if (!img || cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        img = ctx.createImageData(w, h);
      }
      const aspect = width / height;
      const t = time + seed;
      paint(img, (x, y) => fn(x, y, aspect, t), INKS[ink], contrast);
      ctx.putImageData(img, 0, 0);
      frame.current?.(aspect, t);
    };

    const loop = (ts: number) => {
      if (ts - last > 70) {
        last = ts;
        draw(ts / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) return stop();
        draw(last / 1000);
        if (animate && !reduced && !raf) raf = requestAnimationFrame(loop);
      },
      { rootMargin: "200px" },
    );
    const ro = new ResizeObserver(() => visible && draw(last / 1000));
    io.observe(el);
    ro.observe(el);
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
    };
  }, [field, cell, ink, contrast, animate, seed]);

  return (
    <div ref={box} className={cn("relative overflow-hidden", className)}>
      <canvas
        ref={canvas}
        aria-hidden
        className="absolute inset-0 size-full [image-rendering:pixelated]"
      />
      {children}
    </div>
  );
}
