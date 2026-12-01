import { useEffect, useMemo, useState } from 'react';
import { Hanko, OmamoriIcon } from '../components/ui';
import { achievementById } from '../data/achievements';
import { personalize } from '../engine/cheer';
import { buildChallenge, CHALLENGE_LENGTH } from '../engine/lessonBuilder';
import { CHALLENGE_COOLDOWN_DAYS } from '../engine/progress';
import { MAX_FREEZES } from '../engine/streak';
import { exerciseOptions } from '../services/exerciseOptions';
import { useStore } from '../state/store';
import { Session } from './Session';

interface Result {
  won: boolean;
  streak: number;
  achievements: string[];
}

/** Desafío del omamori: 10 preguntas seguidas sin fallar para ganar un amuleto. */
export function Challenge({ onExit }: { onExit: () => void }) {
  const { progress, winChallenge, startChallenge } = useStore();
  const [result, setResult] = useState<Result | null>(null);
  const exercises = useMemo(
    () => buildChallenge(progress.completed, progress.stats, exerciseOptions(progress.settings)),
    // Se genera una vez al entrar.
    [],
  );
  // El intento se gasta al empezar: así salir a media partida (con ✕, atrás o cerrando la app)
  // cuenta como fallo y no sirve para ver preguntas y volver a sortearlas.
  useEffect(startChallenge, [startChallenge]);

  if (result) {
    const freezes = progress.streak.freezes;
    return (
      <div className="complete">
        <div className="complete-body">
          {result.won ? (
            <>
              <Hanko text="守" size={110} tone="ai" animate />
              <h1>{personalize('¡Omamori conseguido{n}!', progress.name)}</h1>
              <p className="muted">
                {CHALLENGE_LENGTH} de {CHALLENGE_LENGTH} sin fallar. Protegerá tu racha el próximo día que no puedas practicar. El siguiente desafío estará
                disponible cuando no te quede ningún omamori y hayan pasado {CHALLENGE_COOLDOWN_DAYS} días.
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
              <h1>{personalize('¡Casi{n}!', progress.name)}</h1>
              <p className="muted">
                Has acertado {result.streak} de {CHALLENGE_LENGTH} seguidas. Para ganar el omamori tienes que llegar a {CHALLENGE_LENGTH} sin fallar.
              </p>
              <p className="note-line">Podrás volver a intentarlo mañana.</p>
              <OmamoriSlots count={freezes} />
            </>
          )}
        </div>
        <footer className="complete-foot">
          <button type="button" className="btn btn-ink btn-block" onClick={onExit}>
            Volver
          </button>
        </footer>
      </div>
    );
  }

  return (
    <Session
      exercises={exercises}
      kind="practice"
      color="var(--ai)"
      title="Desafío del omamori"
      onExit={onExit}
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
