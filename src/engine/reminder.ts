/**
 * Recordatorio de racha dentro de la app: sin servidor no hay notificaciones, así que
 * se avisa al abrirla si hoy todavía no se ha practicado y hay una racha en juego.
 */
import { personalize } from './cheer';
import { dayKey } from './dates';
import { practicedToday, reconcile, type StreakState } from './streak';

export interface StreakRisk {
  /** Días de racha que están en juego. */
  streak: number;
  /** Omamori que la salvarían si hoy no se practica. */
  freezes: number;
  /** Horas que quedan hasta medianoche (redondeando hacia arriba). */
  hoursLeft: number;
}

/** Horas que quedan para considerar que es tarde y avisar con la cuenta atrás. */
export const LATE_HOURS = 4;

/** La racha está en juego hoy: hay racha y todavía no se ha practicado. */
export function streakAtRisk(s: StreakState, now = new Date()): StreakRisk | null {
  const today = dayKey(now);
  const r = reconcile(s, today).streak;
  if (r.current === 0 || practicedToday(r, today)) return null;
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  return { streak: r.current, freezes: r.freezes, hoursLeft: Math.max(1, Math.ceil((midnight.getTime() - now.getTime()) / 3_600_000)) };
}

const days = (n: number) => `${n} ${n === 1 ? 'día' : 'días'}`;
const hours = (n: number) => (n === 1 ? 'Queda 1 hora' : `Quedan ${n} horas`);

/** Textos del aviso según los omamori que queden y la hora, con el nombre si lo hay. */
export function reminderText(r: StreakRisk, name = ''): { title: string; body: string } {
  const title = personalize(`¡Ojo{n}! Tu racha de ${days(r.streak)} está en juego`, name);
  const when = r.hoursLeft <= LATE_HOURS ? `${hours(r.hoursLeft)} para medianoche: si no practicas antes` : 'Si hoy no practicas';
  if (r.freezes > 0) return { title, body: `${when}, se gastará ${r.freezes === 1 ? 'tu único omamori' : `uno de tus ${r.freezes} omamori`}.` };
  return { title, body: `${when}, la perderás. Basta con una lección o un repaso.` };
}
