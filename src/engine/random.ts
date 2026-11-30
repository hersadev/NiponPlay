export type Rng = () => number;

/** Generador reproducible (mulberry32) para simulaciones y pruebas. */
export function seeded(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = <T,>(items: readonly T[], n: number, rng: Rng = Math.random) => shuffle(items, rng).slice(0, n);

/** Elige `n` elementos sin repetir, con probabilidad proporcional a su peso. */
export function weightedSample<T>(items: readonly T[], weight: (t: T) => number, n: number, rng: Rng = Math.random): T[] {
  const pool = items.map((item) => ({ item, w: Math.max(0.0001, weight(item)) }));
  const out: T[] = [];
  while (out.length < n && pool.length) {
    const total = pool.reduce((s, p) => s + p.w, 0);
    let r = rng() * total;
    let i = 0;
    for (; i < pool.length - 1; i++) {
      r -= pool[i].w;
      if (r <= 0) break;
    }
    out.push(pool.splice(i, 1)[0].item);
  }
  return out;
}
