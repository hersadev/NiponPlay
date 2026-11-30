import { addDays, dayKey, weekdayLetter } from '../engine/dates';
import { useStore } from '../state/store';

/** Últimos 7 días: sello rojo si se practicó, omamori si lo salvó un amuleto. */
export function StreakWeek() {
  const { progress } = useStore();
  const today = dayKey();
  const days = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  return (
    <div className="week">
      {days.map((d) => {
        const xp = progress.dayXp[d] ?? 0;
        const frozen = progress.streak.frozenDays.includes(d);
        return (
          <div key={d} className={`week-day ${d === today ? 'week-today' : ''}`}>
            <span className={`week-dot ${xp > 0 ? 'on' : frozen ? 'frozen' : ''}`} lang="ja">
              {xp > 0 ? '済' : frozen ? '守' : ''}
            </span>
            <span className="week-letter">{weekdayLetter(d)}</span>
          </div>
        );
      })}
    </div>
  );
}
