import { useEffect, useMemo, useRef, useState } from 'react';
import { ExerciseView, MutedIcon } from '../components/Exercises';
import { JpLine, Segments, Sheet, SpeakButton, SpeakerIcon } from '../components/ui';
import { isCorrect, solutionOf, withoutAudio, withoutMic } from '../engine/lessonBuilder';
import { AUDIO_PAUSE_MINUTES, type PhraseStat, type SessionResult, type SessionSummary } from '../engine/progress';
import { sfx } from '../services/feedback';
import { digitOf, pressNth, useKeys } from '../services/keyboard';
import { useStore } from '../state/store';
import { PRESENTATION, SELF_GRADED, type Exercise, type Line } from '../types';
import { Complete } from './Complete';
import { unitVars } from '../engine/contrast';

interface Item {
  ex: Exercise;
  /** Posición original: un ejercicio fallado vuelve al final con el mismo origen. */
  origin: number;
  retry: boolean;
}

/** Ejercicios que se pueden fallar en una lección antes de tener que empezarla de nuevo. */
export const MAX_FAILS = 4;

const PRAISE = ['Correcto', 'Muy bien', 'Exacto', 'Así se dice', 'Perfecto', 'その とおり！'];

export function Session({
  exercises,
  kind,
  lessonId,
  color,
  title,
  onExit,
  onChallengeEnd,
  onRestart,
  exam,
}: {
  /**
   * Examen de línea: las falladas no se repiten y, al pasar de `allowed` fallos, se
   * suspende (`onFail`). Si se aprueba, se termina como una sesión y `lessons` quedan hechas.
   */
  exam?: { allowed: number; lessons: string[]; onFail: (mistakes: number) => void };
  /**
   * Activa las vidas: al fallar MAX_FAILS ejercicios la lección se corta y hay
   * que empezarla desde el principio, con ejercicios nuevos.
   */
  onRestart?: () => void;
  /**
   * Modo desafío: al primer fallo se termina (no se repite al final) y no se
   * cuenta como lección. Recibe si se ha superado y cuántas se acertaron seguidas.
   */
  onChallengeEnd?: (won: boolean, streak: number) => void;
  title?: string;
  exercises: Exercise[];
  kind: SessionResult['kind'];
  lessonId?: string;
  color?: string;
  onExit: () => void;
}) {
  const { finishSession, recordStats, progress, audioOn, pauseAudio, resumeAudio, pauseMic } = useStore();
  const [queue, setQueue] = useState<Item[]>(() => exercises.map((ex, origin) => ({ ex, origin, retry: false })));
  const [pos, setPos] = useState(0);
  const [value, setValue] = useState<unknown>(null);
  const [status, setStatus] = useState<'answering' | 'correct' | 'wrong'>('answering');
  const [done, setDone] = useState<Set<number>>(new Set());
  const [summary, setSummary] = useState<SessionSummary | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const [partial, setPartial] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [fails, setFails] = useState(0);
  const [out, setOut] = useState(false);
  const [examMistakes, setExamMistakes] = useState(0);
  /** Posiciones de la cola ya penalizadas, para que parejas y conversaciones resten una sola vida. */
  const penalized = useRef(new Set<number>());
  const stats = useRef({ graded: 0, mistakes: 0, phrases: {} as Record<string, PhraseStat> });
  /** Frases falladas en el ejercicio actual de parejas o conversación (se apuntan al terminarlo). */
  const missed = useRef(new Set<string>());
  /** Pistas pedidas al escribir. En el repaso solo se puede una por ejercicio y no resta puntos. */
  const hints = useRef(0);
  const review = kind === 'practice';
  const startedAt = useRef(Date.now());
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [pos]);
  const challenge = !!onChallengeEnd;
  const lives = !!onRestart;

  const penalize = () => {
    if (!lives || penalized.current.has(pos)) return;
    penalized.current.add(pos);
    setFails((f) => f + 1);
  };

  // Si la última vida se pierde a mitad de unas parejas o una conversación, se corta ahí mismo.
  useEffect(() => {
    if (!lives || fails < MAX_FAILS || status !== 'answering') return;
    const t = setTimeout(() => setOut(true), 700);
    return () => clearTimeout(t);
  }, [lives, fails, status]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const item = queue[pos];
  const self = item ? SELF_GRADED.includes(item.ex.type) : false;
  const ready = self ? PRESENTATION.includes(item.ex.type) || value === 'done' : value !== null && value !== undefined;

  const notePhrase = (id: string | undefined, wrong: boolean) => {
    if (!id) return;
    const s = (stats.current.phrases[id] ??= { seen: 0, wrong: 0 });
    s.seen++;
    if (wrong) s.wrong++;
  };

  /**
   * Guarda lo practicado hasta ahora (y lo vacía, para no contarlo dos veces). Así lo
   * fallado llega al repaso aunque la sesión no se termine: sin vidas, saliendo a
   * mitad, cerrando la app o en el desafío.
   */
  const drainStats = () => {
    const phrases = stats.current.phrases;
    if (!Object.keys(phrases).length) return;
    stats.current.phrases = {};
    recordStats(phrases);
  };

  useEffect(() => {
    window.addEventListener('pagehide', drainStats);
    return () => {
      window.removeEventListener('pagehide', drainStats);
      drainStats();
    };
    // drainStats solo usa refs y recordStats, que no cambia.
  }, []);

  useEffect(() => {
    if (out) drainStats();
  }, [out]);

  const finish = () => {
    sfx.complete();
    const s = stats.current;
    setSummary(
      finishSession({
        kind,
        lessonId,
        graded: Math.max(1, s.graded),
        mistakes: s.mistakes,
        hints: review ? 0 : hints.current,
        phrases: s.phrases,
        skipLessons: exam?.lessons,
        finishedAt: new Date(),
      }),
    );
    s.phrases = {};
  };

  const advance = () => {
    if (challenge && status === 'wrong') {
      drainStats();
      return onChallengeEnd!(false, done.size);
    }
    if (exam && status === 'wrong' && examMistakes > exam.allowed) {
      drainStats();
      return exam.onFail(examMistakes);
    }
    if (lives && fails >= MAX_FAILS) return setOut(true);
    if (challenge && pos + 1 >= queue.length) {
      sfx.complete();
      drainStats();
      return onChallengeEnd!(true, done.size + 1);
    }
    const nextDone = new Set(done);
    if (self || status === 'correct') nextDone.add(item.origin);
    // Las conversaciones y las parejas cuentan cada turno o pareja como una pregunta, y
    // cada frase como vista (y fallada, si se equivocó en ella) para el repaso.
    const parts =
      item.ex.type === 'conversation'
        ? item.ex.conversation.turns.flatMap((t) => ('me' in t ? [t.me.phraseId] : []))
        : item.ex.type === 'match'
          ? item.ex.pairs.map((p) => p.phraseId)
          : [];
    stats.current.graded += parts.length;
    for (const id of parts) notePhrase(id, !!id && missed.current.has(id));
    missed.current.clear();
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
      penalize();
      setStatus('wrong');
      if (exam) setExamMistakes((m) => m + 1);
      else if (!challenge) setQueue((q) => [...q, { ex: item.ex, origin: item.origin, retry: true }]);
    }
  };

  /** Pausa el audio y cambia las escuchas pendientes (incluida la actual) por lectura. */
  const skipAudio = () => {
    pauseAudio();
    if (status === 'answering') setValue(null);
    setQueue((q) => q.map((it, i) => (i >= pos ? { ...it, ex: withoutAudio(it.ex) } : it)));
    setToast(`Audio en pausa durante ${AUDIO_PAUSE_MINUTES} minutos. Las escuchas pasan a ser de lectura.`);
  };

  /** Pausa los ejercicios de hablar y cambia los pendientes (incluido el actual) por su alternativa. */
  const skipMic = () => {
    pauseMic();
    setValue(null);
    setQueue((q) => q.map((it, i) => (i >= pos ? { ...it, ex: withoutMic(it.ex) } : it)));
    setToast(`Sin ejercicios de hablar durante ${AUDIO_PAUSE_MINUTES} minutos.`);
  };

  // Atajos: 1–9 eligen opción (o ficha), Enter comprueba/continúa, Retroceso quita la última ficha, Esc sale.
  useKeys((e) => {
    if (summary || !item) return;
    if (out) {
      if (e.key === 'Enter') {
        e.preventDefault();
        onRestart!();
      }
      return;
    }
    if (confirmExit) return; // la hoja de salir atiende su propio Esc
    if (e.key === 'Enter') {
      e.preventDefault();
      document.querySelector<HTMLButtonElement>('.session-foot .btn:not(:disabled)')?.click();
      return;
    }
    if (e.key === 'Escape') return setConfirmExit(true);
    if (status !== 'answering') return;
    if (e.key === 'Backspace') {
      const tiles = document.querySelectorAll<HTMLButtonElement>('.answer-area .tile');
      tiles[tiles.length - 1]?.click();
      return;
    }
    const n = digitOf(e);
    if (n < 0) return;
    if (!pressNth('.session-body .opts .opt, .session-body .conv-choices .opt', n)) pressNth('.session-body .bank .tile', n);
  });

  if (summary) return <Complete summary={summary} kind={kind} title={title} seconds={Math.round((Date.now() - startedAt.current) / 1000)} onContinue={onExit} />;
  if (!item) return null;
  if (out)
    return (
      <div className="complete">
        <div className="complete-body">
          <span className="page-kanji big" lang="ja">
            迷
          </span>
          <h1>Te has perdido por el camino</h1>
          <p className="muted">
            Has fallado {MAX_FAILS} ejercicios en esta lección. Para seguir adelante tendrás que hacerla de nuevo desde el principio.
          </p>
          <LivesBar left={0} />
        </div>
        <footer className="complete-foot">
          <button type="button" className="btn btn-ink btn-block" onClick={onRestart}>
            Empezar de nuevo
          </button>
          <button type="button" className="btn btn-ghost btn-block" onClick={onExit}>
            Salir
          </button>
        </footer>
      </div>
    );

  const solution = status === 'wrong' ? solutionOf(item.ex) : null;
  /** La frase en japonés del ejercicio, para escucharla después de comprobar. */
  const heard: Line | null =
    'line' in item.ex
      ? item.ex.line
      : item.ex.type === 'pickJapanese' || item.ex.type === 'respond'
        ? item.ex.options[item.ex.answer]
        : null;
  const meaning =
    status === 'correct' && 'line' in item.ex ? item.ex.line.es
      : null;

  return (
    <div className="session" style={unitVars(color ?? 'var(--shu)')}>
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="Salir" onClick={() => setConfirmExit(true)}>
          ✕
        </button>
        <Segments total={exercises.length} done={exam ? pos + (status === 'answering' ? 0 : 1) : done.size} partial={item.retry ? 0 : partial} />
        {lives && <LivesBar left={MAX_FAILS - fails} />}
        {progress.settings.voice && (
          <button
            type="button"
            className={`icon-btn audio-toggle ${audioOn ? '' : 'off'}`}
            aria-label={audioOn ? 'No puedo escuchar ahora' : 'Reactivar audio'}
            title={audioOn ? 'No puedo escuchar ahora' : 'Reactivar audio'}
            onClick={() => {
              if (audioOn) skipAudio();
              else {
                resumeAudio();
                setToast('Audio reactivado.');
              }
            }}
          >
            {audioOn ? <SpeakerIcon /> : <MutedIcon />}
          </button>
        )}
      </header>

      <div role="status">{toast && <div className="toast">{toast}</div>}</div>

      <main className="session-body">
        {challenge && (
          <div className="challenge-bar">
            <span lang="ja">守</span> Desafío · {done.size + (status === 'correct' ? 1 : 0)}/{exercises.length} seguidas sin fallar
          </div>
        )}
        {exam && (
          <div className="challenge-bar">
            <span lang="ja">試</span> Examen · {examMistakes > exam.allowed ? 'suspendido' : `${examMistakes}/${exam.allowed} fallos permitidos`}
          </div>
        )}
        {item.retry && status === 'answering' && <div className="retry-tag">Otra vez · la fallaste antes</div>}
        <ExerciseView
          key={`${pos}-${item.ex.type}`}
          ex={item.ex}
          locked={status !== 'answering'}
          value={value}
          onChange={setValue}
          onMistake={(ids) => {
            stats.current.mistakes++;
            for (const id of ids) if (id) missed.current.add(id);
            penalize();
          }}
          onProgress={setPartial}
          onSkipAudio={skipAudio}
          onSkipMic={skipMic}
          hintLimit={review ? 1 : undefined}
          onHint={() => hints.current++}
        />
      </main>

      <footer className={`session-foot ${status}`}>
        {/* Siempre montada: los lectores de pantalla solo anuncian cambios dentro de una región que ya existía. */}
        <div aria-live="polite">
          {status === 'correct' && (
            <div className="verdict verdict-ok">
              <span className="mark" lang="ja" aria-hidden="true">◯</span>
              <span className="sr-only">Correcto.</span>
              <div className="grow">
                <strong>{praise}</strong>
                {meaning && <span>{meaning}</span>}
              </div>
              {heard && <SpeakButton line={heard} small />}
            </div>
          )}
          {status === 'wrong' && (
            <div className="verdict verdict-bad">
              <span className="mark" lang="ja" aria-hidden="true">✕</span>
              <span className="sr-only">Incorrecto.</span>
              <div>
                <strong>{item.ex.type === 'trueFalse' ? (item.ex.answer ? 'Sí, significa eso:' : 'No, en realidad significa:') : 'Se dice así:'}</strong>
                {typeof solution === 'string' ? (
                  <span>{solution}</span>
                ) : solution ? (
                  <span className="verdict-line">
                    <JpLine line={solution} size="sm" />
                    <em>{solution.es}</em>
                  </span>
                ) : null}
                <small>
                  {challenge
                    ? 'Se acabó el desafío por hoy. Mañana podrás intentarlo de nuevo.'
                    : exam
                      ? examMistakes > exam.allowed
                        ? `Son más de ${exam.allowed} fallos: esta vez no se salta la línea.`
                        : examMistakes === exam.allowed
                          ? 'No puedes fallar ninguna más.'
                          : `Puedes fallar ${exam.allowed - examMistakes === 1 ? '1 más' : `${exam.allowed - examMistakes} más`}.`
                      : lives && fails >= MAX_FAILS
                      ? 'Te has quedado sin vidas: tendrás que empezar la lección de nuevo.'
                      : lives
                        ? `Volverá a salir antes de terminar. ${MAX_FAILS - fails === 1 ? 'Te queda 1 vida.' : `Te quedan ${MAX_FAILS - fails} vidas.`}`
                        : 'Volverá a salir antes de terminar.'}
                </small>
              </div>
              {heard && <SpeakButton line={heard} small />}
            </div>
          )}
        </div>
        <button
          type="button"
          className={`btn btn-block ${status === 'correct' ? 'btn-ok' : status === 'wrong' ? 'btn-bad' : 'btn-ink'}`}
          disabled={!ready}
          onClick={status === 'answering' ? check : advance}
        >
          {(challenge && status === 'wrong') || (exam && status === 'wrong' && examMistakes > exam.allowed) ? 'Ver resultado' : status !== 'answering' || self ? 'Continuar' : 'Comprobar'}
        </button>
        <p className="kbd-hint desktop-only">
          <kbd>1</kbd>–<kbd>9</kbd> elegir · <kbd>Enter</kbd> {status === 'answering' && !self ? 'comprobar' : 'continuar'} · <kbd>Esc</kbd> salir
        </p>
      </footer>

      {confirmExit && (
        <Sheet onClose={() => setConfirmExit(false)}>
          <h3>{challenge ? '¿Abandonar el desafío?' : exam ? '¿Dejar el examen?' : '¿Bajarte en esta estación?'}</h3>
          <p className="muted">
            {challenge
              ? 'Si sales ahora, contará como fallado y no podrás volver a intentarlo hasta mañana.'
              : exam
                ? 'Seguirás en la misma estación. Puedes volver a hacer el examen cuando quieras.'
                : 'Si sales ahora, perderás el progreso de esta lección.'}
          </p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setConfirmExit(false)}>
            {challenge ? 'Seguir con el desafío' : exam ? 'Seguir con el examen' : 'Seguir con la lección'}
          </button>
          <button type="button" className="btn btn-ghost btn-block danger-text" onClick={onExit}>
            {challenge ? 'Abandonar' : 'Salir'}
          </button>
        </Sheet>
      )}
    </div>
  );
}

/** Las vidas que quedan en la lección: llenas las que quedan, vacías las perdidas. */
function LivesBar({ left }: { left: number }) {
  return (
    <div className="lives" role="img" aria-label={left === 1 ? 'Queda 1 vida' : `Quedan ${left} vidas`} title={left === 1 ? 'Queda 1 vida' : `Quedan ${left} vidas`}>
      {Array.from({ length: MAX_FAILS }, (_, i) => (
        <span key={i} className={`life ${i < left ? 'on' : ''}`} aria-hidden>
          ♥
        </span>
      ))}
    </div>
  );
}
