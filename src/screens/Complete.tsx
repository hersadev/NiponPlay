import { useEffect, useState } from 'react';
import { StreakWeek } from '../components/StreakWeek';
import { achievementById } from '../data/achievements';
import type { SessionResult, SessionSummary } from '../engine/progress';
import { sfx } from '../services/feedback';
import { useStore } from '../state/store';

type Step = 'stats' | 'streak' | 'achievements';

export function Complete({ summary, kind, seconds, onContinue }: { summary: SessionSummary; kind: SessionResult['kind']; seconds: number; onContinue: () => void }) {
  const { progress } = useStore();
  const steps: Step[] = ['stats'];
  if (summary.streakExtended) steps.push('streak');
  if (summary.newAchievements.length) steps.push('achievements');
  const [i, setI] = useState(0);
  const step = steps[i];

  useEffect(() => {
    if (step === 'achievements') sfx.achievement();
  }, [step]);

  const next = () => (i + 1 < steps.length ? setI(i + 1) : onContinue());
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  const title = kind === 'conversation' ? '¡Conversación superada!' : kind === 'practice' ? '¡Repaso completado!' : '¡Lección completada!';

  return (
    <div className="complete">
      <div className="complete-body" key={step}>
        {step === 'stats' && (
          <>
            <Confetti />
            <div className="complete-hero">{summary.perfect ? '🏆' : kind === 'conversation' ? '💬' : '🎉'}</div>
            <h1>{title}</h1>
            {summary.perfect && <p className="muted">Sin un solo fallo. すごい！</p>}
            <div className="stat-cards">
              <div className="stat-card gold">
                <span className="stat-label">XP</span>
                <span className="stat-value">+{summary.xp}</span>
              </div>
              <div className="stat-card green">
                <span className="stat-label">Precisión</span>
                <span className="stat-value">{Math.round(summary.accuracy * 100)}%</span>
              </div>
              <div className="stat-card blue">
                <span className="stat-label">Tiempo</span>
                <span className="stat-value">{time}</span>
              </div>
            </div>
            {summary.goalReachedNow && <p className="badge-line">🎯 ¡Objetivo diario cumplido!</p>}
            {summary.levelAfter > summary.levelBefore && <p className="badge-line">⬆️ ¡Subes al nivel {summary.levelAfter}!</p>}
          </>
        )}

        {step === 'streak' && (
          <>
            <div className="streak-hero">
              <span className="streak-flame">🔥</span>
              <span className="streak-number">{summary.streak}</span>
            </div>
            <h1>{summary.streak === 1 ? '¡Racha iniciada!' : `¡${summary.streak} días seguidos!`}</h1>
            <p className="muted">{summary.streak === 1 ? 'Vuelve mañana para mantenerla viva.' : 'Practica cada día para que no se apague.'}</p>
            <StreakWeek />
            {summary.earnedFreeze && <p className="badge-line">🛡️ Has ganado un protector de racha (tienes {progress.streak.freezes}).</p>}
          </>
        )}

        {step === 'achievements' && (
          <>
            <h1>¡Logro desbloqueado!</h1>
            <div className="new-achievements">
              {summary.newAchievements.map((id) => {
                const a = achievementById(id)!;
                return (
                  <div key={id} className="achievement unlocked pop">
                    <span className="achievement-emoji">{a.emoji}</span>
                    <div>
                      <strong>{a.title}</strong>
                      <p>{a.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
      <footer className="complete-foot">
        <button type="button" className="btn btn-primary btn-block" onClick={next}>
          Continuar
        </button>
      </footer>
    </div>
  );
}

function Confetti() {
  const colors = ['#e5383b', '#ffc800', '#58cc02', '#1cb0f6', '#ce82ff'];
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: colors[i % colors.length],
            animationDelay: `${(i % 7) * 0.08}s`,
            animationDuration: `${1.4 + (i % 5) * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}
