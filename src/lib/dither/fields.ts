import { clamp, fbm, smooth, vnoise } from "./noise";

/** A scalar field: brightness 0..1 at (x, y) in 0..1, for an aspect ratio and time. */
export type Field = (x: number, y: number, aspect: number, t: number) => number;

const hbar: Field = (x) => 0.1 + 0.9 * Math.pow(x, 1.15);

const area: Field = (x, y) => {
  let c = 0.88;
  for (const m of [0.08, 0.3, 0.54, 0.76]) c -= 0.17 * smooth(clamp((x - m) / 0.07 + 0.5));
  c += 0.025 * Math.sin(x * 21) + (vnoise(x * 9, 2) - 0.5) * 0.04;
  if (y < c) return 1;
  const t = (y - c) / (1 - c);
  return y - c < 0.012 ? 0.04 : 0.12 + 0.72 * Math.pow(t, 0.8);
};

/** Dense toward the top-right corner, fading away from it. */
const corner: Field = (x, y) => {
  const d = smooth(clamp(x * 1.1)) * smooth(clamp((1 - y) * 1.1));
  return 1 - 0.8 * d * d;
};

const waves: Field = (x, y, a) => {
  const swell = 2.4 * Math.sin(x * a * 3.2) + 1.5 * Math.sin(x * a * 8 + 1.3);
  const v = 0.5 + 0.5 * Math.sin(y * 20 + swell + fbm(x * a * 2, y * 2, 3) * 3);
  return v * 0.72 + 0.28 * (1 - Math.abs(y - 0.5) * 1.1) + 0.05;
};

const spiral: Field = (x, y, a) => {
  const dx = (x - 0.5) * a;
  const dy = y - 0.5;
  const d = Math.hypot(dx, dy);
  return clamp(
    (0.5 + 0.5 * Math.sin(d * 60 - Math.atan2(dy, dx) * 2.5)) * 0.8 * (1 - clamp(d * 1.15)),
  );
};

const sphere: Field = (x, y, a) => {
  const dx = (x - 0.5) * a;
  const dy = y - 0.47;
  const r = 0.34;
  const d = Math.hypot(dx, dy);
  if (d < r) {
    const nz = Math.sqrt(1 - (d / r) ** 2);
    const light = (dx / r) * -0.5 + (dy / r) * -0.6 + nz * 0.62;
    return clamp(0.04 + Math.max(0, light) * 1.05);
  }
  const shadow = Math.hypot(dx * 0.8, (y - 0.86) * 3.2);
  return 0.97 - clamp(1 - shadow / 0.28) * 0.5 - fbm(x * a * 4, y * 4, 3) * 0.06;
};

const clouds: Field = (x, y, a, t) => {
  const n = fbm(x * a * 2.3 + t * 0.06, y * 2.3 - t * 0.03, 5);
  return 0.12 + n * 0.75 + (1 - y) * 0.5 - 0.18;
};

const topo: Field = (x, y, a) => {
  const n = fbm(x * a * 2.2 + 3, y * 2.2 + 1, 4);
  return 0.35 + Math.abs(((n * 9) % 1) - 0.5) * 1.3;
};

const rings: Field = (x, y, a) => {
  const d1 = Math.hypot((x - 0.3) * a, y - 0.55);
  const d2 = Math.hypot((x - 0.74) * a, y - 0.42);
  const v = 0.5 + 0.28 * Math.sin(d1 * 46) + 0.28 * Math.sin(d2 * 46);
  return v * (0.55 + 0.45 * Math.min(1, Math.hypot((x - 0.5) * a, y - 0.5) * 1.6)) + 0.08;
};

const steps: Field = (x, y, a) => {
  const n = 16;
  const cx = Math.floor(x * a * n);
  const fx = (x * a * n) % 1;
  const h = 0.12 + 0.6 * smooth(clamp(cx / (a * n))) + 0.2 * vnoise(cx * 1.7, 3.1);
  const up = 1 - y;
  return fx < 0.14 || up > h ? 1 : 0.08 + (up / h) * 0.55;
};

const BLOBS = [
  [0.3, 0.4, 0.2],
  [0.58, 0.55, 0.26],
  [0.72, 0.3, 0.16],
  [0.45, 0.75, 0.14],
];
const blob: Field = (x, y, a) => {
  let sum = 0;
  for (const [bx, by, r] of BLOBS) sum += (r * r) / (Math.hypot((x - bx) * a, y - by) ** 2 + 0.002);
  return clamp(1.05 - sum * 0.55 + fbm(x * a * 5, y * 5, 2) * 0.1);
};

const arcs: Field = (x, y, a) => {
  const d = Math.hypot((x - 0.5) * a, y - 1.1);
  const v = clamp(0.5 + 0.5 * Math.sin(d * 38) + (fbm(x * a * 3, y * 3, 3) - 0.5) * 0.5);
  return v * (0.5 + y * 0.5) + (1 - y) * 0.35;
};

/* ───────── mountain range: layered ridges, lit and shaded faces, snow caps ───────── */

type Layer = { b: number; A: number; f: number; s: number; tone: number; m: number; g: number };
export type Peak = { x: number; y: number; q: number; layer: number };

const LAYERS: Layer[] = [
  { b: 0.3, A: 0.26, f: 0.9, s: 0.012, tone: 0.82, m: 0.5, g: 0.1 },
  { b: 0.43, A: 0.27, f: 1.3, s: 0.025, tone: 0.68, m: 0.55, g: 0.14 },
  { b: 0.57, A: 0.26, f: 1.8, s: 0.045, tone: 0.54, m: 0.55, g: 0.18 },
  { b: 0.71, A: 0.22, f: 2.5, s: 0.08, tone: 0.4, m: 0.5, g: 0.22 },
  { b: 0.88, A: 0.18, f: 3.4, s: 0.13, tone: 0.24, m: 0.32, g: 0.24 },
];
/** Higher means narrower, pointier peaks. The far ridges are the sharpest. */
const SHARPNESS = [2.4, 2.0, 1.65, 1.25, 1.05];
const SUN_X = 0.5;

const ridged = (x: number, y: number) => {
  let sum = 0;
  let amp = 0.5;
  let freq = 1;
  for (let k = 0; k < 4; k++) {
    sum += amp * (1 - Math.abs(2 * vnoise(x * freq, y) - 1));
    freq *= 2.2;
    amp *= 0.5;
  }
  return sum;
};

const ridgeY = (i: number, x: number, a: number, t: number) => {
  const l = LAYERS[i];
  const shape = Math.pow(
    Math.min(1, ridged(x * a * l.f + t * l.s * 3 + i * 9.1, i * 5.7) / 0.875),
    SHARPNESS[i],
  );
  return l.b - l.A * (shape * 0.875 * 1.5 - 0.45);
};

const allRidges = (x: number, a: number, t: number) => LAYERS.map((_, i) => ridgeY(i, x, a, t));

/** Local summits of the three far ridges, used to plant labels. */
export const mountainPeaks = (a: number, t: number): Peak[] => {
  const steps = 220;
  const out: Peak[] = [];
  for (let i = 0; i < 3; i++) {
    const ys = Array.from({ length: steps + 1 }, (_, k) => ridgeY(i, k / steps, a, t));
    for (let k = 1; k < steps; k++) {
      if (!(ys[k] < ys[k - 1] && ys[k] <= ys[k + 1])) continue;
      const q = (LAYERS[i].b - ys[k]) / LAYERS[i].A;
      if (q < 0.1) continue;
      const curve = ys[k - 1] - 2 * ys[k] + ys[k + 1];
      const offset = curve ? (0.5 * (ys[k - 1] - ys[k + 1])) / curve : 0;
      out.push({ x: (k + offset) / steps, y: ys[k], q, layer: i });
    }
  }
  return out;
};

type Column = { r: number[]; slope: number[] };
const cache = { t: NaN, a: NaN, cols: new Map<number, Column>() };

const column = (x: number, a: number, t: number): Column => {
  if (t !== cache.t || a !== cache.a) Object.assign(cache, { t, a, cols: new Map() });
  let col = cache.cols.get(x);
  if (!col) {
    const r = allRidges(x, a, t);
    col = { r, slope: allRidges(x + 0.004, a, t).map((v, i) => v - r[i]) };
    cache.cols.set(x, col);
  }
  return col;
};

const sky = (x: number, y: number, a: number, t: number) => {
  const v = 0.9 + 0.09 * smooth(clamp(y / 0.5));
  return y < 0.3 && vnoise(x * a * 2.6 + t * 0.03, y * 40) > 0.66 ? Math.min(1, v + 0.08) : v;
};

const mountains: Field = (x, y, a, t) => {
  const col = column(x, a, t);
  for (let i = LAYERS.length - 1; i >= 0; i--) {
    if (y < col.r[i]) continue;
    const l = LAYERS[i];
    const d = y - col.r[i];
    const lit = Math.max(-1, Math.min(1, col.slope[i] * (x < SUN_X ? 1 : -1) * 50));
    const gully = (vnoise(x * a * (22 + i * 8), y * 2.4 + i * 7) - 0.5) * l.g * 2;
    const top = 1 - smooth(clamp(d / 0.28));
    const mist =
      smooth(clamp(d / 0.3)) * l.m * (0.7 + 0.6 * vnoise(x * a * 2.2 + t * 0.05, y * 7 + i * 3));
    let v =
      l.tone +
      (0.97 - l.tone) * mist +
      gully * (1 - mist * 0.7) +
      lit * 0.12 * top -
      0.13 * (1 - clamp(d / 0.008));
    const q = (l.b - col.r[i]) / l.A;
    const snow = (q - 0.34) * 0.34 + (vnoise(x * a * 40, y * 32) - 0.5) * 0.02;
    if (i <= 2 && q > 0.34 && d < snow) v = lit < 0 ? 0.88 : 1;
    return v;
  }
  return sky(x, y, a, t);
};

export const fields = {
  hbar,
  corner,
  area,
  waves,
  spiral,
  sphere,
  mountains,
  clouds,
  topo,
  rings,
  steps,
  blob,
  arcs,
} satisfies Record<string, Field>;
export type FieldName = keyof typeof fields;
