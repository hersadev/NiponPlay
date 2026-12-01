import { useEffect, useMemo, useRef, useState } from 'react';
import { MutedIcon } from '../components/Exercises';
import { StoryCover } from '../components/StoryCover';
import { kanjiOf } from '../data/kanji';
import { groupPunct, JpWord, LoadError, Loading, Segments, Sheet, SpeakerIcon } from '../components/ui';
import { loadStory } from '../data/stories';
import type { SessionSummary } from '../engine/progress';
import { shuffle } from '../engine/random';
import { sfx } from '../services/feedback';
import { scrollAboveFooter } from '../services/scroll';
import { digitOf, useKeys } from '../services/keyboard';
import { pause, preload, speakLine, speakToken, stop } from '../services/speech';
import { useStore } from '../state/store';
import type { Line, Story, Token } from '../types';
import { Complete } from './Complete';

interface QuestionState {
  /** Opciones incorrectas ya tocadas. */
  wrong: number[];
  solved: boolean;
}

export function StoryReader({ id, onExit }: { id: string; onExit: () => void }) {
  // El texto de cada historia se descarga al abrirla (con la app instalada ya está en caché).
  const [story, setStory] = useState<Story | null | 'error'>(null);
  useEffect(() => {
    let alive = true;
    loadStory(id).then(
      (st) => alive && setStory(st ?? 'error'),
      () => alive && setStory('error'),
    );
    return () => {
      alive = false;
    };
  }, [id]);
  if (story === 'error') return <LoadError onExit={onExit} />;
  if (!story) return <Loading />;
  return <Reader story={story} onExit={onExit} />;
}

function Reader({ story, onExit }: { story: Story; onExit: () => void }) {
  const { progress, finishSession, audioOn, pauseAudio, resumeAudio } = useStore();
  const steps = story.steps;
  const [pos, setPos] = useState(0);
  const [showEs, setShowEs] = useState(false);
  const [questions, setQuestions] = useState<Record<number, QuestionState>>({});
  const [choices, setChoices] = useState<Record<number, number>>({});
  const [word, setWord] = useState<Token | null>(null);
  const [summary, setSummary] = useState<SessionSummary | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const mistakes = useRef(0);
  const startedAt = useRef(Date.now());
  const endRef = useRef<HTMLDivElement>(null);
  /** Baja hasta lo último que ha salido, sin que lo tape la barra de abajo. */
  const scrollToEnd = () => scrollAboveFooter(endRef.current);

  /** Orden barajado de las opciones de cada pregunta (la correcta es la 0 en los datos). */
  const order = useMemo(() => steps.map((st) => (st.kind === 'question' ? shuffle(st.options.map((_, i) => i)) : [])), [steps]);
  // Alex, el protagonista, habla con la voz que se haya elegido en el perfil.
  const voiceOf = (who: string) => (who === 'alex' ? progress.settings.heroVoice : story.cast[who]?.voice ?? 'f');

  const step = steps[pos];
  const isLast = pos === steps.length - 1;
  const stepDone =
    step.kind === 'line' || (step.kind === 'question' && questions[pos]?.solved) || (step.kind === 'choice' && choices[pos] !== undefined);

  // Cada línea nueva se lee en voz alta; se precarga la siguiente.
  useEffect(() => {
    if (step.kind === 'line') void speakLine(step.line, { voice: voiceOf(step.who) });
    const next = steps[pos + 1];
    if (next?.kind === 'line') preload(next.line, voiceOf(next.who));
    scrollToEnd();
    // Solo al avanzar en la historia.
  }, [pos]);

  useEffect(() => () => stop(), []);

  const answer = (i: number, opt: number) => {
    const q = questions[i] ?? { wrong: [], solved: false };
    if (q.solved || q.wrong.includes(opt)) return;
    setWord(null);
    if (opt === 0) {
      sfx.correct();
      setQuestions({ ...questions, [i]: { ...q, solved: true } });
    } else {
      sfx.wrong();
      mistakes.current++;
      setQuestions({ ...questions, [i]: { ...q, wrong: [...q.wrong, opt] } });
    }
    setTimeout(scrollToEnd, 50);
  };

  const choose = (i: number, opt: number) => {
    const st = steps[i];
    if (st.kind !== 'choice' || choices[i] !== undefined) return;
    setWord(null);
    sfx.tap();
    setChoices({ ...choices, [i]: opt });
    const o = st.options[opt];
    // La respuesta llega tras una pausa breve, como en una conversación de verdad.
    void speakLine(o.say, { voice: voiceOf('alex') })
      .then(() => pause(350))
      .then(() => speakLine(o.reply.line, { voice: voiceOf(o.reply.who) }));
    setTimeout(scrollToEnd, 50);
  };

  const next = () => {
    if (!stepDone) return;
    setWord(null);
    if (!isLast) {
      setPos(pos + 1);
      return;
    }
    stop();
    sfx.complete();
    const graded = steps.filter((st) => st.kind === 'question').length;
    setSummary(
      finishSession({
        kind: 'story',
        lessonId: story.id,
        graded: Math.max(1, graded),
        mistakes: mistakes.current,
        phrases: {},
        finishedAt: new Date(),
      }),
    );
  };

  // Atajos: 1–9 eligen en la pregunta o decisión actual, Enter sigue, T traducción, Esc sale.
  useKeys((e) => {
    if (summary) return;
    if (confirmExit) return; // la hoja de salir atiende su propio Esc
    if (e.key === 'Enter') {
      e.preventDefault();
      next();
      return;
    }
    if (e.key === 'Escape') return setConfirmExit(true);
    if (e.key === 't' || e.key === 'T') return setShowEs((v) => !v);
    const n = digitOf(e);
    if (n < 0) return;
    if (step.kind === 'question' && n < order[pos].length) answer(pos, order[pos][n]);
    if (step.kind === 'choice' && n < step.options.length) choose(pos, n);
  });

  if (summary)
    return <Complete summary={summary} kind="story" title={story.title} seconds={Math.round((Date.now() - startedAt.current) / 1000)} onContinue={onExit} />;

  const romaji = progress.settings.romaji;

  return (
    <div className="session story">
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="Salir" onClick={() => setConfirmExit(true)}>
          ✕
        </button>
        <Segments total={steps.length} done={pos + (stepDone ? 1 : 0)} />
        <button type="button" className={`icon-btn translate-toggle ${showEs ? 'on' : ''}`} aria-label="Mostrar traducción" onClick={() => setShowEs((v) => !v)} lang="ja">
          訳
        </button>
        {progress.settings.voice && (
          <button type="button" className={`icon-btn audio-toggle ${audioOn ? '' : 'off'}`} aria-label={audioOn ? 'No puedo escuchar ahora' : 'Reactivar audio'} onClick={() => (audioOn ? pauseAudio() : resumeAudio())}>
            {audioOn ? <SpeakerIcon /> : <MutedIcon />}
          </button>
        )}
      </header>

      <main className="session-body story-body" onClick={() => setWord(null)}>
        <StoryCover id={story.id} className="story-banner" />
        <div className="story-cover">
          <div>
            <div className="story-cover-jp" lang="ja">{story.titleJp}</div>
            <h1>{story.title}</h1>
          </div>
        </div>
        {pos === 0 && <p className="tap-hint">Toca cualquier palabra para ver qué significa. 訳 muestra la traducción.</p>}

        {steps.slice(0, pos + 1).map((st, i) => {
          if (st.kind === 'line') {
            const ch = story.cast[st.who];
            const narr = st.who === 'narrador';
            return (
              <div key={i} className={`story-line ${narr ? 'narration' : ''} ${st.who === 'alex' ? 'me' : ''}`}>
                {!narr && (
                  <span className="story-speaker">
                    <span className="avatar">{ch.avatar}</span>
                    <small>{ch.name}</small>
                  </span>
                )}
                <div className="story-text">
                  <Words line={st.line} romaji={romaji} onWord={setWord} />
                  <div className="story-actions">
                    <button type="button" className="mini-speak" aria-label="Escuchar" onClick={(e) => { e.stopPropagation(); void speakLine(st.line, { voice: voiceOf(st.who) }); }}>
                      <SpeakerIcon />
                    </button>
                    <button type="button" className="mini-speak" aria-label="Escuchar despacio" onClick={(e) => { e.stopPropagation(); void speakLine(st.line, { voice: voiceOf(st.who), slow: true }); }}>
                      🐢
                    </button>
                  </div>
                  {showEs && <p className="story-es">{st.line.es}</p>}
                </div>
              </div>
            );
          }
          if (st.kind === 'question') {
            const q = questions[i] ?? { wrong: [], solved: false };
            return (
              <div key={i} className="story-question">
                <div className="story-question-kicker" lang="ja">問 · Comprensión</div>
                <p className="story-question-prompt">{st.prompt}</p>
                <div className="opts">
                  {order[i].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`opt ${q.solved && opt === 0 ? 'correct' : ''} ${q.wrong.includes(opt) ? 'wrong' : ''} ${q.solved && opt !== 0 ? 'dim' : ''}`}
                      disabled={q.solved || q.wrong.includes(opt)}
                      onClick={(e) => {
                        e.stopPropagation();
                        answer(i, opt);
                      }}
                    >
                      {st.options[opt]}
                    </button>
                  ))}
                </div>
              </div>
            );
          }
          const picked = choices[i];
          return (
            <div key={i} className="story-choice">
              <div className="story-question-kicker" lang="ja">選 · {st.prompt}</div>
              {picked === undefined ? (
                <div className="opts">
                  {st.options.map((o, k) => (
                    <button key={k} type="button" className="opt opt-jp" onClick={(e) => { e.stopPropagation(); choose(i, k); }}>
                      <Words line={o.say} romaji={romaji} />
                      {showEs && <span className="opt-es">{o.say.es}</span>}
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <div className="story-line me">
                    <span className="story-speaker">
                      <span className="avatar">{story.cast.alex.avatar}</span>
                      <small>{story.cast.alex.name}</small>
                    </span>
                    <div className="story-text">
                      <Words line={st.options[picked].say} romaji={romaji} onWord={setWord} />
                      {showEs && <p className="story-es">{st.options[picked].say.es}</p>}
                    </div>
                  </div>
                  <ReplyLine story={story} who={st.options[picked].reply.who} line={st.options[picked].reply.line} romaji={romaji} showEs={showEs} onWord={setWord} />
                </>
              )}
            </div>
          );
        })}
        <div ref={endRef} />
      </main>

      {word && (
        <div className="word-pop" role="dialog">
          <button type="button" className="word-pop-speak" onClick={() => speakToken(word)} aria-label="Escuchar palabra">
            <SpeakerIcon />
          </button>
          <div className="grow">
            <div className="word-pop-jp" lang="ja"><JpWord t={word} /></div>
            <div className="muted small">{word.ro}{progress.settings.kanji && kanjiOf(word) ? ` · ${word.jp}` : ''}</div>
          </div>
          <div className="word-pop-es">{word.es ?? '—'}</div>
          <button type="button" className="icon-btn" aria-label="Cerrar" onClick={() => setWord(null)}>
            ✕
          </button>
        </div>
      )}

      <footer className="session-foot">
        <button type="button" className="btn btn-ink btn-block" disabled={!stepDone} onClick={next}>
          {!stepDone ? (step.kind === 'question' ? 'Responde para seguir' : 'Elige qué decir') : isLast ? 'Terminar la historia' : 'Seguir'}
        </button>
      </footer>

      {confirmExit && (
        <Sheet onClose={() => setConfirmExit(false)}>
          <h3>¿Dejar la historia?</h3>
          <p className="muted">Si sales ahora, tendrás que empezarla de nuevo.</p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setConfirmExit(false)}>
            Seguir leyendo
          </button>
          <button type="button" className="btn btn-ghost btn-block danger-text" onClick={onExit}>
            Salir
          </button>
        </Sheet>
      )}
    </div>
  );
}

function ReplyLine({ story, who, line, romaji, showEs, onWord }: { story: Story; who: string; line: Line; romaji: boolean; showEs: boolean; onWord: (t: Token) => void }) {
  const ch = story.cast[who];
  const narr = who === 'narrador';
  return (
    <div className={`story-line ${narr ? 'narration' : ''}`}>
      {!narr && (
        <span className="story-speaker">
          <span className="avatar">{ch.avatar}</span>
          <small>{ch.name}</small>
        </span>
      )}
      <div className="story-text">
        <Words line={line} romaji={romaji} onWord={onWord} />
        {showEs && <p className="story-es">{line.es}</p>}
      </div>
    </div>
  );
}

/** Línea japonesa con cada palabra tocable para ver su significado. */
function Words({ line, romaji, onWord }: { line: Line; romaji: boolean; onWord?: (t: Token) => void }) {
  return (
    <span className="jpline jpline-lg story-words" lang="ja">
      {groupPunct(line.tokens).map(({ t, i, tail }) =>
        t.punct ? (
          <span key={i} className="tok tok-punct">
            <span className="jp">{t.jp}</span>
            {romaji && <span className="ro">{'\u00a0'}</span>}
          </span>
        ) : onWord ? (
          <button
            key={i}
            type="button"
            className="tok tok-word"
            onClick={(e) => {
              e.stopPropagation();
              speakToken(t);
              onWord(t);
            }}
          >
            <span className="jp"><JpWord t={t} /></span>
            {tail && <span className="jp-tail">{tail}</span>}
            {romaji && <span className="ro">{t.ro}</span>}
          </button>
        ) : (
          <span key={i} className="tok">
            <span className="jp">
              <JpWord t={t} tail={tail} />
            </span>
            {romaji && <span className="ro">{t.ro}</span>}
          </span>
        ),
      )}
    </span>
  );
}
