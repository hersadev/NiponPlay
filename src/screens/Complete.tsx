import { useEffect, useState } from 'react';
import { StreakWeek } from '../components/StreakWeek';
import { Hanko, OmamoriIcon } from '../components/ui';
import { achievementById } from '../data/achievements';
import type { SessionResult, SessionSummary } from '../engine/progress';
import { rankOf } from '../engine/xp';
import { sfx } from '../services/feedback';
import { useStore } from '../state/store';

type Step = 'ticket' | 'streak' | 'stamps';

const KIND_LABEL: Record<SessionResult['kind'], string> = {
  learn: 'Lección completada',
  conversation: 'Conversación superada',
  practice: 'Repaso terminado',
  story: 'Historia leída',
};

export function Complete({
  summary,
  kind,
  title,
  seconds,
  onContinue,
}: {
  summary: SessionSummary;
  kind: SessionResult['kind'];
  title?: string;
  seconds: number;
  onContinue: () => void;
}) {
  const { progress } = useStore();
  const steps: Step[] = ['ticket'];
  if (summary.streakExtended) steps.push('streak');
  if (summary.newAchievements.length) steps.push('stamps');
  const [i, setI] = useState(0);
  const step = steps[i];

  useEffect(() => {
    if (step === 'stamps') sfx.achievement();
  }, [step]);

  const next = () => (i + 1 < steps.length ? setI(i + 1) : onContinue());
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const today = new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });

  return (
    <div className="complete">
      <div className="complete-body" key={step}>
        {step === 'ticket' && (
          <>
            <div className="ticket">
              <div className="ticket-head">
                <small lang="ja">乗車券 · {today}</small>
                <span className="ticket-kind">{KIND_LABEL[kind]}</span>
                <h2>{title ?? 'Repaso del día'}</h2>
              </div>
              <div className="ticket-tear" />
              <dl className="ticket-rows">
                <div>
                  <dt>Puntos</dt>
                  <dd>+{summary.xp}</dd>
                </div>
                <div>
                  <dt>Precisión</dt>
                  <dd>{Math.round(summary.accuracy * 100)}%</dd>
                </div>
                <div>
                  <dt>Tiempo</dt>
                  <dd>{time}</dd>
                </div>
              </dl>
              <div className="ticket-stamp">
                <Hanko text={summary.perfect ? '満点' : '合格'} size={84} animate />
              </div>
            </div>
            <p className="stamp-caption">
              {summary.perfect ? (
                <>
                  <b lang="ja">満点</b> (manten): sin un solo fallo.
                </>
              ) : (
                <>
                  <b lang="ja">合格</b> (gōkaku): superada.
                </>
              )}
            </p>
            {summary.goalReachedNow && <p className="note-line">Objetivo del día cumplido.</p>}
            {summary.levelAfter > summary.levelBefore && (
              <p className="note-line">
                Nuevo rango: <b lang="ja">{rankOf(summary.levelAfter).jp}</b> ({rankOf(summary.levelAfter).ro})
              </p>
            )}
          </>
        )}

        {step === 'streak' && (
          <>
            <div className="streak-hero" lang="ja">
              <span className="streak-hero-kanji">連続</span>
              <span className="streak-hero-number">{summary.streak}</span>
              <span className="streak-hero-unit">日</span>
            </div>
            <h1>{summary.streak === 1 ? 'Primer día del viaje' : `${summary.streak} días seguidos`}</h1>
            <p className="muted">{summary.streak === 1 ? 'Vuelve mañana para empezar tu racha.' : 'Cada día que practicas suma un sello más.'}</p>
            <StreakWeek />
            {summary.earnedFreeze && (
              <p className="note-line">
                <OmamoriIcon /> Has ganado un omamori: protegerá tu racha si un día no puedes practicar (tienes {progress.streak.freezes}).
              </p>
            )}
          </>
        )}

        {step === 'stamps' && (
          <>
            <h1>Sello nuevo</h1>
            <p className="muted">Se ha añadido a tu cuaderno de sellos.</p>
            <div className="new-stamps">
              {summary.newAchievements.map((id) => {
                const a = achievementById(id)!;
                return (
                  <div key={id} className="stamp-card">
                    <span className="stamp unlocked hanko-in">{a.emoji}</span>
                    <strong>{a.title}</strong>
                    <small>{a.description}</small>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
      <footer className="complete-foot">
        <button type="button" className="btn btn-ink btn-block" onClick={next}>
          Continuar
        </button>
      </footer>
    </div>
  );
}
