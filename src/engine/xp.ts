/** XP total necesaria para alcanzar el nivel `n` (nivel 1 = 0 XP). */
export const xpForLevel = (n: number) => 15 * n * (n - 1);

export function levelOf(xp: number): number {
  let n = 1;
  while (xp >= xpForLevel(n + 1)) n++;
  return n;
}

/** Progreso dentro del nivel actual: [xp ganada en el nivel, xp que pide el nivel]. */
export function levelProgress(xp: number): [number, number] {
  const n = levelOf(xp);
  return [xp - xpForLevel(n), xpForLevel(n + 1) - xpForLevel(n)];
}

export const XP = {
  learn: 10,
  conversation: 15,
  practice: 8,
  perfectBonus: 5,
};
