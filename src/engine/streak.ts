import { addDays, diffDays } from './dates';

export interface StreakState {
  current: number;
  best: number;
  /** Último día con actividad (o cubierto por un protector). */
  lastDay: string | null;
  /** Protectores de racha disponibles: cubren un día sin practicar. */
  freezes: number;
  /** Días salvados por un protector (para pintarlos en el calendario). */
  frozenDays: string[];
}

export const MAX_FREEZES = 3;
/** Cada cuántos días de racha se gana un protector. */
export const FREEZE_EVERY = 18;

export const emptyStreak = (): StreakState => ({ current: 0, best: 0, lastDay: null, freezes: 0, frozenDays: [] });

export interface ReconcileResult {
  streak: StreakState;
  usedFreezes: number;
  /** Racha que se ha perdido (0 si no se ha perdido nada). */
  lost: number;
}

/**
 * Pone la racha al día: si se saltaron días, gasta protectores para cubrirlos
 * o, si no hay suficientes, la reinicia.
 */
export function reconcile(s: StreakState, today: string): ReconcileResult {
  if (!s.lastDay || s.current === 0) return { streak: s, usedFreezes: 0, lost: 0 };
  const gap = diffDays(s.lastDay, today);
  if (gap <= 1) return { streak: s, usedFreezes: 0, lost: 0 };

  const missed = gap - 1;
  if (s.freezes >= missed) {
    const covered = Array.from({ length: missed }, (_, i) => addDays(s.lastDay!, i + 1));
    return {
      streak: {
        ...s,
        freezes: s.freezes - missed,
        lastDay: addDays(today, -1),
        frozenDays: [...s.frozenDays, ...covered].slice(-60),
      },
      usedFreezes: missed,
      lost: 0,
    };
  }
  return { streak: { ...s, current: 0 }, usedFreezes: 0, lost: s.current };
}

export interface ActivityResult {
  streak: StreakState;
  /** La racha ha subido hoy (primera actividad del día). */
  extended: boolean;
  earnedFreeze: boolean;
}

/** Suma un omamori (desafío superado), sin pasar del máximo. */
export const addFreeze = (s: StreakState): StreakState => ({ ...s, freezes: Math.min(MAX_FREEZES, s.freezes + 1) });

/**
 * Registra que hoy se ha completado una lección. `canEarnFreeze` permite ganar
 * el omamori de cada FREEZE_EVERY días de racha (solo tras completar las líneas A y B).
 */
export function registerActivity(s: StreakState, today: string, canEarnFreeze = true): ActivityResult {
  const r = reconcile(s, today).streak;
  if (r.lastDay === today) return { streak: r, extended: false, earnedFreeze: false };

  const continues = r.current > 0 && r.lastDay !== null && diffDays(r.lastDay, today) === 1;
  const current = continues ? r.current + 1 : 1;
  const earnedFreeze = canEarnFreeze && current % FREEZE_EVERY === 0 && r.freezes < MAX_FREEZES;
  return {
    streak: {
      ...r,
      current,
      best: Math.max(r.best, current),
      lastDay: today,
      freezes: r.freezes + (earnedFreeze ? 1 : 0),
    },
    extended: true,
    earnedFreeze,
  };
}

/** Racha que se muestra hoy (0 si ya se ha perdido). */
export const visibleStreak = (s: StreakState, today: string) => reconcile(s, today).streak.current;

export const practicedToday = (s: StreakState, today: string) => s.lastDay === today;
