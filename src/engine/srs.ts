/**
 * Repaso espaciado tipo Leitner: cada frase está en una caja, y cada caja tiene un
 * intervalo en días. Acertar una frase cuando le toca la sube de caja (más días hasta
 * el próximo repaso); fallarla la devuelve a la primera (repasar mañana).
 */
import { addDays, diffDays } from './dates';

/** Días hasta el próximo repaso según la caja. */
export const INTERVALS = [1, 2, 4, 7, 15, 30, 60];
export const MAX_BOX = INTERVALS.length - 1;

export interface Schedule {
  /** Caja de Leitner (0 = recién aprendida o fallada). */
  box: number;
  /** Último día en que se practicó (YYYY-MM-DD). */
  last: string;
  /** Día en que toca repasarla. */
  due: string;
}

/**
 * Nuevo calendario de una frase tras practicarla hoy.
 * - Fallada en la sesión: vuelve a la caja 0.
 * - Acertada cuando tocaba (o ya pasada la fecha): sube una caja.
 * - Acertada antes de tiempo: se queda igual (repetirla el mismo día no la adelanta).
 */
export function reschedule(old: Partial<Schedule> | undefined, failed: boolean, today: string): Schedule {
  if (failed || !old?.due || old.box === undefined) return { box: 0, last: today, due: addDays(today, INTERVALS[0]) };
  if (diffDays(old.due, today) < 0) return { box: old.box, due: old.due, last: today };
  const box = Math.min(MAX_BOX, old.box + 1);
  return { box, last: today, due: addDays(today, INTERVALS[box]) };
}

export const isDue = (s: Partial<Schedule> | undefined, today: string) => !!s?.due && diffDays(s.due, today) >= 0;

/** Días de retraso (0 si toca hoy, negativo si aún no toca). */
export const overdue = (s: Partial<Schedule> | undefined, today: string) => (s?.due ? diffDays(s.due, today) : 0);

/** Nivel de dominio para mostrar: 0 nueva, 1 aprendiendo, 2 repasando, 3 dominada. */
export function mastery(s: Partial<Schedule> | undefined): 0 | 1 | 2 | 3 {
  if (s?.box === undefined) return 0;
  if (s.box <= 1) return 1;
  if (s.box <= 3) return 2;
  return 3;
}

export const MASTERY_LABEL = ['Nueva', 'Aprendiendo', 'Repasando', 'Dominada'] as const;

/** «hoy», «mañana», «en 4 días»… para el próximo repaso de una frase. */
export function dueLabel(due: string | undefined, today: string): string {
  if (!due) return 'sin fecha';
  const n = diffDays(today, due);
  if (n <= 0) return 'hoy';
  if (n === 1) return 'mañana';
  if (n === 2) return 'pasado mañana';
  return `en ${n} días`;
}
