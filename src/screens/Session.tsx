import { useMemo, useRef, useState } from 'react';
import { ExerciseView } from '../components/Exercises';
import { JpLine, ProgressBar, Sheet } from '../components/ui';
import { isCorrect, solutionOf } from '../engine/lessonBuilder';
import type { PhraseStat, SessionResult, SessionSummary } from '../engine/progress';
import { sfx } from '../services/feedback';
import { useStore } from '../state/store';
import { SELF_GRADED, type Exercise } from '../types';
import { Complete } from './Complete';

interface Item {
  ex: Exercise;
  /** Posición original: un ejercicio fallado vuelve al final con el mismo origen. */
  origin: number;
  retry: boolean;
}

const PRAISE = ['¡Muy bien!', '¡Perfecto!', '¡Genial!', '¡Eso es!', '¡Bien hecho!', 'すごい！'];

export function Session({
  exercises,
  kind,
  lessonId,
  color,
  onExit,
}: {
  exercises: Exercise[];
  kind: SessionResult['kind'];
  lessonId?: string;
  color?: string;
  onExit: () => void;
}) {
  const { finishSession } = useStore();
  const [queue, setQueue] = useState<Item[]>(() => exercises.map((ex, origin) => ({ ex, origin, retry: false })));
  const [pos, setPos] = useState(0);
  const [value, setValue] = useState<unknown>(null);
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>('answering');
  const [done, setDone] = useState<Set<number>>(new Set());
  const [summary, setSummary] = useState<SessionSummary | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [partial, setPartial] = useState(0);
  const stats = useRef({ graded: 0, mistakes: 0, phrases: {} as Record<string, PhraseStat> });
  const startedAt = useRef(Date.now());
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [pos]);

  const item = queue[pos];
  const self = item ? SELF_GRADED.includes(item.ex.type) : false;
  const ready = self ? item?.ex.type === 'intro' || value === 'done' : value !== null && value !== undefined;

  const notePhrase = (id: string | undefined, wrong: boolean) => {
    if (!id) return;
    const s = (stats.current.phrases[id] ??= { seen: 0, wrong: 0 });
    s.seen++;
    if (wrong) s.wrong++;
  };

  const finish = () => {
    sfx.complete();
    const s = stats.current;
    setSummary(
      finishSession({
        kind,
        lessonId,
        graded: Math.max(1, s.graded),
        mistakes: s.mistakes,
        phrases: s.phrases,
        finishedAt: new Date(),
      }),
    );
  };

  const advance = () => {
    const nextDone = new Set(done);
    if (self || status === 'correct') nextDone.add(item.origin);
    // Las conversaciones y las parejas cuentan cada turno o pareja como una pregunta.
    if (item.ex.type === 'conversation') stats.current.graded += item.ex.conversation.turns.filter((t) => 'me' in t).length;
    if (item.ex.type === 'match') stats.current.graded += item.ex.pairs.length;
    setDone(nextDone);
    setValue(null);
    setPartial(0);
    setStatus('answering');
    if (pos + 1 >= queue.length) finish();
    else setPos(pos + 1);
  };

  const check = () => {
    if (!item || !ready) return;
    if (self) return advance();
    const ok = isCorrect(item.ex, value);
    const phraseId = 'phraseId' in item.ex ? item.ex.phraseId : undefined;
    if (!item.retry) {
      stats.current.graded++;
      if (!ok) stats.current.mistakes++;
    }
    notePhrase(phraseId, !ok);
    if (ok) {
      sfx.correct();
      setStatus('correct');
    } else {
      sfx.wrong();
      setStatus('wrong');
      setQueue((q) => [...q, { ex: item.ex, origin: item.origin, retry: true }]);
    }
  };

  if (summary) return <Complete summary={summary} kind={kind} seconds={Math.round((Date.now() - startedAt.current) / 1000)} onContinue={onExit} />;
  if (!item) return null;

  const solution = status === 'wrong' ? solutionOf(item.ex) : null;
  const meaning =
    status === 'correct' && (item.ex.type === 'build' || item.ex.type === 'fill' || item.ex.type === 'listen' || item.ex.type === 'pickMeaning')
      ? 'line' in item.ex
        ? item.ex.line.es
        : null
      : null;

  return (
    <div className="session" style={{ ['--accent' as string]: color ?? 'var(--green)' }}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="Salir" onClick={() => setConfirmExit(true)}>
          ✕
        </button>
        <ProgressBar value={(done.size + (item.retry ? 0 : partial)) / exercises.length} />
      </header>

      <main className="session-body">
        {item.retry && status === 'answering' && <div className="retry-tag">🔁 Fallo anterior</div>}
        <ExerciseView
          key={pos}
          ex={item.ex}
          locked={status !== 'answering'}
          value={value}
          onChange={setValue}
          onMistake={() => {
            stats.current.mistakes++;
          }}
          onProgress={setPartial}
        />
      </main>

      <footer className={`session-foot ${status}`}>
        {status === 'correct' && (
          <div className="verdict">
            <strong>✓ {praise}</strong>
            {meaning && <span>{meaning}</span>}
          </div>
        )}
        {status === 'wrong' && (
          <div className="verdict">
            <strong>✗ Respuesta correcta:</strong>
            {typeof solution === 'string' ? (
              <span>{solution}</span>
            ) : solution ? (
              <span className="verdict-line">
                <JpLine line={solution} size="sm" />
                <em>{solution.es}</em>
              </span>
            ) : null}
            <small>La repetirás al final.</small>
          </div>
        )}
        <button
          type="button"
          className={`btn btn-primary btn-block ${status === 'wrong' ? 'btn-danger' : ''}`}
          disabled={!ready}
          onClick={status === 'answering' ? check : advance}
        >
          {status !== 'answering' || self ? 'Continuar' : 'Comprobar'}
        </button>
      </footer>

      {confirmExit && (
        <Sheet onClose={() => setConfirmExit(false)}>
          <div className="sheet-emoji">🥺</div>
          <h3>¿Seguro que quieres salir?</h3>
          <p className="muted">Perderás el progreso de esta lección.</p>
          <button type="button" className="btn btn-primary btn-block" onClick={() => setConfirmExit(false)}>
            Seguir aprendiendo
          </button>
          <button type="button" className="btn btn-ghost btn-block danger-text" onClick={onExit}>
            Salir
          </button>
        </Sheet>
      )}
    </div>
  );
}
