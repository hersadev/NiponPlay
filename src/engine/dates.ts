/** Fecha local en formato YYYY-MM-DD (la racha se cuenta en el huso del móvil). */
export function dayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parse(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12); // mediodía: evita saltos por cambio de hora
}

export function addDays(key: string, n: number): string {
  const d = parse(key);
  d.setDate(d.getDate() + n);
  return dayKey(d);
}

/** Días entre dos fechas: diffDays('2026-01-01', '2026-01-03') === 2 */
export function diffDays(from: string, to: string): number {
  return Math.round((parse(to).getTime() - parse(from).getTime()) / 86_400_000);
}

const WEEKDAYS = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
export const weekdayLetter = (key: string) => WEEKDAYS[parse(key).getDay()];
