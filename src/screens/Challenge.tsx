import { useMemo, useState } from 'react';
import { Hanko, OmamoriIcon } from '../components/ui';
import { achievementById } from '../data/achievements';
import { buildChallenge, CHALLENGE_LENGTH } from '../engine/lessonBuilder';
import { audioActive } from '../engine/progress';
import { MAX_FREEZES } from '../engine/streak';
import { hasJapaneseVoice } from '../services/speech';
import { useStore } from '../state/store';
import { Session } from './Session';

interface Result {
  won: boolean;
  streak: number;
  achievements: string[];
}

/** Desafío del omamori: 10 preguntas seguidas sin fallar para ganar un amuleto. */
export function Challenge({ onExit }: { onExit: () => void }) {
  const { progress, winChallenge, failChallenge } = useStore();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const exercises = useMemo(
    () => buildChallenge(progress.completed, progress.stats, { audio: audioActive(progress.settings) && hasJapaneseVoice() }),
    // Un juego de preguntas nuevo en cada intento.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [attempt],
  );

  if (result) {
    const freezes = progress.streak.freezes;
    return (
      <div className="complete">
        <div className="complete-body">
          {result.won ? (
            <>
              <Hanko text="守" size={110} tone="ai" animate />
              <h1>¡Omamori conseguido!</h1>
              <p className="muted">
                {CHALLENGE_LENGTH} de {CHALLENGE_LENGTH} sin fallar. Ahora tienes {freezes} de {MAX_FREEZES}.
              </p>
              <OmamoriSlots count={freezes} />
              {result.achievements.map((id) => {
                const a = achievementById(id)!;
                return (
                  <p key={id} className="note-line">
                    {a.emoji} Sello nuevo: {a.title}
                  </p>
                );
              })}
            </>
          ) : (
            <>
              <span className="page-kanji big" lang="ja">惜</span>
              <h1>¡Casi!</h1>
              <p className="muted">
                Has acertado {result.streak} de {CHALLENGE_LENGTH} seguidas. Para ganar el omamori tienes que llegar a {CHALLENGE_LENGTH} sin fallar.
              </p>
              <p className="note-line">Podrás volver a intentarlo mañana.</p>
              <OmamoriSlots count={freezes} />
            </>
          )}
        </div>
        <footer className="complete-foot">
          {result.won && freezes < MAX_FREEZES && (
            <button
              type="button"
              className="btn btn-secondary btn-block"
              onClick={() => {
                setResult(null);
                setAttempt((n) => n + 1);
              }}
            >
              Ir a por otro
            </button>
          )}
          <button type="button" className="btn btn-ink btn-block" onClick={onExit}>
            Volver
          </button>
        </footer>
      </div>
    );
  }

  return (
    <Session
      key={attempt}
      exercises={exercises}
      kind="practice"
      color="var(--ai)"
      title="Desafío del omamori"
      onExit={onExit}
      onChallengeMiss={failChallenge}
      onChallengeEnd={(won, streak) => setResult({ won, streak, achievements: won ? winChallenge() : [] })}
    />
  );
}

/** Los huecos de omamori: llenos los que tienes, vacíos los que puedes ganar. */
export function OmamoriSlots({ count }: { count: number }) {
  return (
    <div className="omamori-slots" aria-label={`${count} de ${MAX_FREEZES} omamori`}>
      {Array.from({ length: MAX_FREEZES }, (_, i) => (
        <span key={i} className={`omamori-slot ${i < count ? 'on' : ''}`}>
          <OmamoriIcon size={34} />
        </span>
      ))}
    </div>
  );
}
