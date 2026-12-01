import { useEffect, useState } from 'react';
import { LESSONS } from '../data';
import { reviewIds } from '../engine/reviewItems';
import { dayKey } from '../engine/dates';
import { reminderText, streakAtRisk } from '../engine/reminder';
import type { StreakState } from '../engine/streak';
import { readLocal, writeLocal } from '../services/storage';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

const HIDDEN_KEY = 'niponplay:reminder-hidden';

/** El aviso se ve ahora: hay racha en juego y no se ha ocultado hoy. */
export const reminderShown = (streak: StreakState, now = new Date()) =>
  !!streakAtRisk(streak, now) && readLocal(HIDDEN_KEY) !== dayKey(now);

/** Aviso en la pantalla principal cuando hoy aún no se ha practicado y hay racha en juego. */
export function StreakReminder() {
  const { progress } = useStore();
  const [now, setNow] = useState(() => new Date());
  const [hiddenOn, setHiddenOn] = useState(() => readLocal(HIDDEN_KEY));

  // Si la app se queda abierta, la cuenta atrás y el cambio de día se actualizan solos.
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 5 * 60_000);
    const onVisible = () => document.visibilityState === 'visible' && setNow(new Date());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(t);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  const risk = streakAtRisk(progress.streak, now);
  const today = dayKey(now);
  if (!risk || hiddenOn === today) return null;

  const { title, body } = reminderText(risk, progress.name);
  // Lo más corto que cuenta para la racha: un repaso; si aún no se puede, la siguiente lección.
  const canReview = reviewIds(progress.completed).length >= 3;
  const next = LESSONS.find((l) => !progress.completed[l.id]);
  const action = canReview
    ? { label: 'Repaso rápido', go: () => navigate('/practica/sesion') }
    : next
      ? { label: 'Siguiente lección', go: () => navigate(`/leccion/${next.id}`) }
      : null;

  return (
    <section className={`streak-reminder ${risk.freezes ? '' : 'urgent'}`} role="status">
      <span className="streak-reminder-kanji" lang="ja" aria-hidden="true">
        連
      </span>
      <div className="grow">
        <strong>{title}</strong>
        <p>{body}</p>
        {action && (
          <button type="button" className="btn btn-ink btn-sm" onClick={action.go}>
            {action.label}
          </button>
        )}
      </div>
      <button
        type="button"
        className="icon-btn"
        aria-label="Ocultar hasta mañana"
        title="Ocultar hasta mañana"
        onClick={() => {
          writeLocal(HIDDEN_KEY, today);
          setHiddenOn(today);
        }}
      >
        ✕
      </button>
    </section>
  );
}
