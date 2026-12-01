import { useMemo, useState } from 'react';
import { JpLine, SpeakButton } from '../components/ui';
import { curiosityById, CURIOSITY_COLOR as COLOR } from '../data/curiosities';
import { unitVars } from '../engine/contrast';
import { buildCuriosityPractice, curiosityPhrases } from '../engine/curiosityBuilder';
import { exerciseOptions } from '../services/exerciseOptions';
import { useStore } from '../state/store';
import { Session } from './Session';

/** Una curiosidad: el texto, sus palabras con audio y la práctica de vocabulario. */
export function CuriosityReader({ id, onExit }: { id: string; onExit: () => void }) {
  const { progress } = useStore();
  const c = curiosityById(id)!;
  const [practice, setPractice] = useState(0);
  const phrases = useMemo(() => curiosityPhrases(c), [c]);
  // Se genera una vez por intento, como las lecciones.
  const exercises = useMemo(() => (practice ? buildCuriosityPractice(c, exerciseOptions(progress.settings)) : []), [practice]);
  const done = progress.completed[c.id];

  if (practice)
    return <Session key={practice} exercises={exercises} kind="curiosity" lessonId={c.id} color={COLOR} title={c.title} onExit={() => setPractice(0)} />;

  return (
    <div className="page curiosity" style={unitVars(COLOR)}>
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={onExit}>
          ←
        </button>
        <div>
          <div className="unit-kicker" lang="ja">
            豆知識 · {c.titleJp}
          </div>
          <h1>{c.title}</h1>
        </div>
      </header>

      <div className="curiosity-cols">
        <article className="card curiosity-text">
          <span className="curiosity-emoji" aria-hidden="true">
            {c.emoji}
          </span>
          {c.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>

        <div className="card">
          <h3>Vocabulario</h3>
          <ul className="phrase-list">
            {phrases.map((p) => (
              <li key={p.id}>
                <SpeakButton line={p} withSlow={false} />
                <div>
                  <JpLine line={p} size="sm" />
                  <div className="muted small">{p.es}</div>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setPractice((n) => n + 1)}>
            {done ? 'Practicar otra vez' : 'Practicar estas palabras'}
          </button>
          {done && <p className="muted small center">Mejor precisión {Math.round(done.best * 100)}%</p>}
        </div>
      </div>
    </div>
  );
}
