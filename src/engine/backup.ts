/**
 * Aviso de copia de seguridad: el progreso solo vive en el navegador, así que cada
 * cierto tiempo se recuerda exportar una copia.
 */
import { dayKey, diffDays } from './dates';
import type { Progress } from './progress';

/** Días sin copia a partir de los que se avisa. */
export const BACKUP_EVERY_DAYS = 10;
/** En Safari sin instalar (que borra los datos de las webs que no se abren en 7 días), antes. */
export const BACKUP_EVERY_DAYS_AT_RISK = 3;
/** Días que se esconde el aviso al tocar «Ahora no». */
export const BACKUP_SNOOZE_DAYS = 3;

export interface BackupDue {
  /** Días desde la última copia (o desde que se empezó, si no hay ninguna). */
  days: number;
  /** Nunca se ha guardado una copia. */
  never: boolean;
}

/** Primer día con progreso: la primera lección completada. */
function firstDay(p: Pick<Progress, 'completed'>): string | null {
  let first: string | null = null;
  for (const r of Object.values(p.completed)) {
    const d = new Date(r.firstAt);
    if (Number.isNaN(d.getTime())) continue;
    const k = dayKey(d);
    if (!first || diffDays(k, first) > 0) first = k;
  }
  return first;
}

/** Si toca recordar la copia, cuántos días lleva sin ella; si no, null. */
export function backupDue(p: Pick<Progress, 'completed' | 'lastBackupAt'>, now = new Date(), every = BACKUP_EVERY_DAYS): BackupDue | null {
  const since = p.lastBackupAt ? dayKey(new Date(p.lastBackupAt)) : firstDay(p);
  if (!since) return null;
  const days = diffDays(since, dayKey(now));
  return days >= every ? { days, never: !p.lastBackupAt } : null;
}

/** «hoy», «ayer», «hace 5 días» o «nunca», para la última copia. */
export function lastBackupLabel(p: Pick<Progress, 'lastBackupAt'>, now = new Date()): string {
  if (!p.lastBackupAt) return 'nunca';
  const n = diffDays(dayKey(new Date(p.lastBackupAt)), dayKey(now));
  return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días`;
}
