/**
 * Tiny elliptic-curve arithmetic over a small prime field, for teaching
 * visualisations only. Same curve shape as secp256k1 (y² = x³ + 7), but
 * with a toy prime so every point can be drawn on screen.
 */

export type Point = { x: number; y: number } | null; // null = point at infinity

export const mod = (a: number, p: number) => ((a % p) + p) % p;

export function inv(a: number, p: number): number {
  // Extended Euclid
  let [r0, r1] = [mod(a, p), p];
  let [s0, s1] = [1, 0];
  while (r1 !== 0) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  return mod(s0, p);
}

export function onCurve(P: Point, a: number, b: number, p: number) {
  if (!P) return true;
  return mod(P.y * P.y - (P.x * P.x * P.x + a * P.x + b), p) === 0;
}

export function add(P: Point, Q: Point, a: number, p: number): Point {
  if (!P) return Q;
  if (!Q) return P;
  if (P.x === Q.x && mod(P.y + Q.y, p) === 0) return null;
  let m: number;
  if (P.x === Q.x && P.y === Q.y) {
    m = mod((3 * P.x * P.x + a) * inv(2 * P.y, p), p);
  } else {
    m = mod((Q.y - P.y) * inv(Q.x - P.x, p), p);
  }
  const x = mod(m * m - P.x - Q.x, p);
  const y = mod(m * (P.x - x) - P.y, p);
  return { x, y };
}

export function mul(k: number, P: Point, a: number, p: number): Point {
  let R: Point = null;
  let A = P;
  let n = k;
  while (n > 0) {
    if (n & 1) R = add(R, A, a, p);
    A = add(A, A, a, p);
    n >>= 1;
  }
  return R;
}

export function allPoints(a: number, b: number, p: number) {
  const pts: { x: number; y: number }[] = [];
  const sq = new Map<number, number[]>();
  for (let y = 0; y < p; y++) {
    const v = (y * y) % p;
    if (!sq.has(v)) sq.set(v, []);
    sq.get(v)!.push(y);
  }
  for (let x = 0; x < p; x++) {
    const rhs = mod(x * x * x + a * x + b, p);
    for (const y of sq.get(rhs) ?? []) pts.push({ x, y });
  }
  return pts;
}

/** Order of P (smallest n > 0 with nP = ∞). */
export function order(P: Point, a: number, p: number, limit = 10000) {
  let R = P;
  for (let n = 1; n < limit; n++) {
    if (!R) return n;
    R = add(R, P, a, p);
  }
  return -1;
}

/** Read a CSS custom property as a colour string. */
export function cssVar(name: string, el: Element = document.documentElement) {
  return getComputedStyle(el).getPropertyValue(name).trim();
}

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* View-transition lifecycle helpers: every viz registers its observers /
   rAF loops here so they are torn down before Astro swaps the page. */
const cleanups: (() => void)[] = [];
let bound = false;

export function onTeardown(fn: () => void) {
  cleanups.push(fn);
  if (!bound && typeof document !== 'undefined') {
    bound = true;
    document.addEventListener('astro:before-swap', () => {
      while (cleanups.length) {
        try {
          cleanups.pop()!();
        } catch {
          /* ignore */
        }
      }
    });
  }
}

/** Observe theme flips and resizes; auto-disconnects on navigation. */
export function watch(el: Element, redraw: () => void, resize: () => void) {
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  const mo = new MutationObserver(redraw);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  onTeardown(() => {
    ro.disconnect();
    mo.disconnect();
  });
}

/** Device-pixel-ratio aware canvas sizing; returns css size. */
export function fitCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const r = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(r.width * dpr);
  canvas.height = Math.round(r.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w: r.width, h: r.height };
}
