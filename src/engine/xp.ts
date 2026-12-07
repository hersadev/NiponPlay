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

const DAN = ['初段', '二段', '三段', '四段', '五段', '六段', '七段', '八段', '九段', '十段'];
const KYU_READ = ['jukkyuu', 'kyuukyuu', 'hachikyuu', 'nanakyuu', 'rokkyuu', 'gokyuu', 'yonkyuu', 'sankyuu', 'nikyuu', 'ikkyuu'];
const DAN_READ = ['shodan', 'nidan', 'sandan', 'yondan', 'godan', 'rokudan', 'nanadan', 'hachidan', 'kudan', 'juudan'];

/**
 * Rango al estilo de las artes marciales y los exámenes japoneses:
 * se empieza en 10級 (kyuu) y se baja hasta 1級; después vienen los 段 (dan).
 */
export function rankOf(level: number): { jp: string; ro: string } {
  if (level <= 10) return { jp: `${11 - level}級`, ro: KYU_READ[level - 1] };
  const d = Math.min(level - 11, DAN.length - 1);
  return { jp: DAN[d], ro: DAN_READ[d] };
}

export const XP = {
  learn: 10,
  conversation: 15,
  practice: 8,
  story: 12,
  curiosity: 8,
  /** Examen de línea aprobado (una vez por línea). */
  exam: 20,
  perfectBonus: 5,
};

/** Veces que una lección o historia da todos sus puntos; desde la siguiente, da la mitad. */
export const FULL_XP_TIMES = 2;

/**
 * Puntos de una sesión. Si es de menos valor (lección o historia repetida más de
 * FULL_XP_TIMES veces, o repaso sin frases pendientes), la mitad y sin el extra por no fallar:
 * así no se sube de rango ni se cumple el objetivo repitiendo lo mismo sin aprender nada.
 */
export function sessionXp(kind: keyof Omit<typeof XP, 'perfectBonus'>, perfect: boolean, reduced: boolean): number {
  if (reduced) return Math.ceil(XP[kind] / 2);
  return XP[kind] + (perfect ? XP.perfectBonus : 0);
}

/**
 * Puntos que se pierden por las pistas pedidas al escribir. Cada ejercicio vale su parte de
 * los puntos de la sesión (xp / preguntas) y cada pista quita un tercio de esa parte; el total
 * se redondea a favor de la sesión, de modo que pedir pistas siempre cuesta al menos un punto.
 */
export function hintXpLoss(xp: number, graded: number, hints: number): number {
  if (!hints || !xp) return 0;
  const left = Math.max(0, Math.floor(xp - (hints * xp) / (3 * Math.max(1, graded))));
  return xp - left;
}
