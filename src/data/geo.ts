// Deterministic wavy-line generator for the stratum boundaries.
// Same seed -> same line on every build, so nothing shifts between deploys.

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** y-values of a gentle sediment boundary across `w` units. */
export function wave(seed: number, w: number, y: number, amp: number, steps = 64): [number, number][] {
  const r = rng(seed);
  const comps = [0, 1, 2, 3].map((i) => ({
    f: (0.6 + r() * 1.4) * (i + 1),
    p: r() * Math.PI * 2,
    a: amp / (i * 1.3 + 1),
  }));
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * w;
    const u = (x / w) * Math.PI * 2;
    let dy = 0;
    for (const c of comps) dy += Math.sin(u * c.f + c.p) * c.a;
    pts.push([x, y + dy]);
  }
  return pts;
}

/** Smooth path through points (Catmull-Rom to cubic Bezier). */
export function smooth(pts: [number, number][]): string {
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/** Closed band: wavy top edge down to the bottom of the box. */
export function band(seed: number, w: number, h: number, y: number, amp: number): string {
  const top = smooth(wave(seed, w, y, amp));
  return `${top}L${w},${h}L0,${h}Z`;
}

/** Tree-line silhouette: a run of soft canopy bumps along a base line. */
export function canopy(seed: number, x0: number, x1: number, base: number, hMin: number, hMax: number): string {
  const r = rng(seed);
  let x = x0;
  let d = `M${x0},${base}`;
  while (x < x1) {
    const w = 10 + r() * 34;
    const h = hMin + r() * (hMax - hMin);
    const nx = Math.min(x + w, x1);
    d += `Q${(x + nx) / 2},${(base - h * 1.25).toFixed(1)} ${nx.toFixed(1)},${(base - h * 0.35 * r()).toFixed(1)}`;
    x = nx;
  }
  d += `L${x1},${base}Z`;
  return d;
}
