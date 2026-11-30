import { useEffect, useMemo, useRef, useState } from 'react';
import { jpText, roText } from '../data/line';
import { shuffle } from '../engine/random';
import { sfx } from '../services/feedback';
import { speakLine, speakToken } from '../services/speech';
import { useStore } from '../state/store';
import type { Exercise, Line, Token, Voice } from '../types';
import { JpLine, SpeakButton, SpeakerIcon } from './ui';

type Of<T extends Exercise['type']> = Extract<Exercise, { type: T }>;

export interface ExerciseProps<T extends Exercise['type'] = Exercise['type']> {
  ex: Of<T>;
  /** Ya se ha comprobado: no se puede cambiar la respuesta. */
  locked: boolean;
  value: unknown;
  onChange: (v: unknown) => void;
  onMistake: () => void;
  /** Avance dentro de un ejercicio largo (0–1), para la barra de progreso. */
  onProgress?: (v: number) => void;
  /** «No puedo escuchar ahora»: pausa el audio y cambia la escucha por lectura. */
  onSkipAudio?: () => void;
}

function useAutoSpeak(line: Line | null, voice: Voice = 'f') {
  const { audioOn } = useStore();
  useEffect(() => {
    if (!line || !audioOn) return;
    const t = setTimeout(() => speakLine(line, { voice }), 250);
    return () => clearTimeout(t);
    // Solo al mostrar el ejercicio.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [line]);
}

function optionClass(i: number | string, value: unknown, answer: unknown, locked: boolean) {
  const selected = value === i;
  if (!locked) return selected ? 'opt selected' : 'opt';
  if (i === answer) return 'opt correct';
  if (selected) return 'opt wrong';
  return 'opt dim';
}

export function IntroEx({ ex }: ExerciseProps<'intro'>) {
  useAutoSpeak(ex.phrase);
  return (
    <div className="ex ex-intro">
      <div className="ex-kicker"><span lang="ja">新</span> Frase nueva</div>
      <div className="intro-card">
        <SpeakButton line={ex.phrase} big />
        <JpLine line={ex.phrase} size="xl" />
        <div className="intro-es">{ex.phrase.es}</div>
        {ex.phrase.note && <p className="intro-note">💡 {ex.phrase.note}</p>}
      </div>
    </div>
  );
}

export function PickMeaningEx({ ex, locked, value, onChange }: ExerciseProps<'pickMeaning'>) {
  useAutoSpeak(ex.line);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué significa?</h2>
      <div className="prompt-line">
        <SpeakButton line={ex.line} />
        <JpLine line={ex.line} size="lg" />
      </div>
      <div className="opts">
        {ex.options.map((o) => (
          <button key={o} type="button" className={optionClass(o, value, ex.answer, locked)} disabled={locked} onClick={() => { sfx.tap(); onChange(o); }}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

function JpOptions({ options, answer, value, locked, onChange, speakOnTap = true }: { options: Line[]; answer: number; value: unknown; locked: boolean; onChange: (v: unknown) => void; speakOnTap?: boolean }) {
  return (
    <div className="opts">
      {options.map((o, i) => (
        <button
          key={jpText(o)}
          type="button"
          className={optionClass(i, value, answer, locked) + ' opt-jp'}
          disabled={locked}
          onClick={() => {
            sfx.tap();
            if (speakOnTap) speakLine(o);
            onChange(i);
          }}
        >
          <JpLine line={o} />
        </button>
      ))}
    </div>
  );
}

export function PickJapaneseEx({ ex, locked, value, onChange }: ExerciseProps<'pickJapanese'>) {
  return (
    <div className="ex">
      <h2 className="ex-title">¿Cómo se dice?</h2>
      <p className="prompt-es">«{ex.es}»</p>
      <p className="tap-hint">Al tocar una opción, la oirás.</p>
      <JpOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} />
    </div>
  );
}

export function ListenEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'listen'>) {
  useAutoSpeak(ex.line);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué has oído?</h2>
      <div className="listen-buttons">
        <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
          <SpeakerIcon />
        </button>
        <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
          🐢
        </button>
      </div>
      <JpOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} speakOnTap={false} />
      {!locked && onSkipAudio && (
        <button type="button" className="skip-audio" onClick={onSkipAudio}>
          <MutedIcon /> No puedo escuchar ahora
        </button>
      )}
    </div>
  );
}

export function BuildEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'build' | 'dictation'>) {
  const { progress } = useStore();
  const dictation = ex.type === 'dictation';
  useAutoSpeak(dictation ? ex.line : null);
  const tiles = ex.tiles;
  // Guardamos índices de fichas para admitir dos fichas con el mismo texto.
  const chosenIdx = useRef<number[]>([]);
  const [, force] = useState(0);
  useEffect(() => {
    if (!value) chosenIdx.current = [];
  }, [value]);

  const emit = () => {
    const chosen = chosenIdx.current.map((i) => tiles[i]);
    onChange(chosen.length ? chosen : null);
    force((n) => n + 1);
  };
  const add = (i: number) => {
    if (locked) return;
    speakToken(tiles[i]);
    chosenIdx.current = [...chosenIdx.current, i];
    emit();
  };
  const remove = (pos: number) => {
    if (locked) return;
    sfx.tap();
    chosenIdx.current = chosenIdx.current.filter((_, k) => k !== pos);
    emit();
  };

  const TileView = ({ t }: { t: Token }) => (
    <>
      <span className="jp" lang="ja">{t.jp}</span>
      {progress.settings.romaji && <span className="ro">{t.ro}</span>}
    </>
  );

  return (
    <div className="ex">
      {dictation ? (
        <>
          <h2 className="ex-title">Dictado: ordena lo que oyes</h2>
          <div className="listen-buttons listen-buttons-sm">
            <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
              <SpeakerIcon />
            </button>
            <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
              🐢
            </button>
          </div>
          {locked && <p className="prompt-es center">«{ex.line.es}»</p>}
        </>
      ) : (
        <>
          <h2 className="ex-title">Traduce esta frase</h2>
          <p className="prompt-es">«{ex.es}»</p>
        </>
      )}
      <div className={`answer-area ${locked ? 'locked' : ''}`}>
        {chosenIdx.current.map((i, pos) => (
          <button key={`${i}-${pos}`} type="button" className="tile" onClick={() => remove(pos)}>
            <TileView t={tiles[i]} />
          </button>
        ))}
      </div>
      <div className="bank">
        {tiles.map((t, i) => {
          const used = chosenIdx.current.includes(i);
          return (
            <button key={i} type="button" className={`tile ${used ? 'tile-used' : ''}`} disabled={used || locked} onClick={() => add(i)}>
              <TileView t={t} />
            </button>
          );
        })}
      </div>
      {dictation && !locked && onSkipAudio && (
        <button type="button" className="skip-audio" onClick={onSkipAudio}>
          <MutedIcon /> No puedo escuchar ahora
        </button>
      )}
    </div>
  );
}

export function TrueFalseEx({ ex, locked, value, onChange }: ExerciseProps<'trueFalse'>) {
  useAutoSpeak(ex.line);
  const choices: [boolean, string][] = [
    [true, '◯ Sí, significa eso'],
    [false, '✕ No, es otra cosa'],
  ];
  return (
    <div className="ex">
      <h2 className="ex-title">¿Verdadero o falso?</h2>
      <div className="prompt-line">
        <SpeakButton line={ex.line} />
        <JpLine line={ex.line} size="lg" />
      </div>
      <div className="tf-card">
        <span className="tf-eq" aria-hidden="true">＝</span>
        <span>«{ex.es}»</span>
      </div>
      <div className="opts">
        {choices.map(([v, label]) => (
          <button key={label} type="button" className={optionClass(String(v), value === null || value === undefined ? value : String(value), String(ex.answer), locked)} disabled={locked} onClick={() => { sfx.tap(); onChange(v); }}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function WordEx({ ex, locked, value, onChange }: ExerciseProps<'word'>) {
  const { progress } = useStore();
  const answer = ex.line.tokens[ex.blank].jp;
  return (
    <div className="ex">
      <h2 className="ex-title">Completa la palabra que falta</h2>
      <p className="prompt-es">«{ex.line.es}»</p>
      <div className="prompt-line center">
        <JpLine line={ex.line} size="lg" blank={ex.blank} blankValue={(value as string) ?? null} />
      </div>
      <div className="opts opts-row opts-wrap">
        {ex.options.map((o) => (
          <button
            key={o.jp}
            type="button"
            className={optionClass(o.jp, value, answer, locked) + ' opt-word'}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              speakToken(o);
              onChange(o.jp);
            }}
          >
            <span className="jp" lang="ja">{o.jp}</span>
            {progress.settings.romaji && <span className="ro">{o.ro}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FillEx({ ex, locked, value, onChange }: ExerciseProps<'fill'>) {
  const answer = ex.line.tokens[ex.blank].jp;
  return (
    <div className="ex">
      <h2 className="ex-title">Completa con la partícula</h2>
      <p className="prompt-es">«{ex.line.es}»</p>
      <div className="prompt-line center">
        <JpLine line={ex.line} size="lg" blank={ex.blank} blankValue={(value as string) ?? null} />
      </div>
      <div className="opts opts-row">
        {ex.options.map((o) => (
          <button key={o} type="button" className={optionClass(o, value, answer, locked) + ' opt-particle'} disabled={locked} onClick={() => { sfx.tap(); onChange(o); }}>
            <span className="jp" lang="ja">{o}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function MatchEx({ ex, onChange, onMistake }: ExerciseProps<'match'>) {
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (selL === null || selR === null) return;
    if (selL === selR) {
      sfx.correct();
      const next = new Set(done).add(selL);
      setDone(next);
      if (next.size === ex.pairs.length) onChange('done');
    } else {
      sfx.wrong();
      onMistake();
      setBad([selL, selR]);
      setTimeout(() => setBad(null), 500);
    }
    setSelL(null);
    setSelR(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selL, selR]);

  const cls = (side: 'l' | 'r', i: number) => {
    if (done.has(i)) return 'match done';
    if (bad && bad[side === 'l' ? 0 : 1] === i) return 'match bad';
    if ((side === 'l' ? selL : selR) === i) return 'match selected';
    return 'match';
  };

  return (
    <div className="ex">
      <h2 className="ex-title">Une las parejas</h2>
      <div className="match-grid">
        <div className="match-col">
          {left.map((i) => (
            <button key={i} type="button" className={cls('l', i)} disabled={done.has(i)} onClick={() => { speakLine(ex.pairs[i].jp); setSelL(i); }}>
              <JpLine line={ex.pairs[i].jp} size="sm" />
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((i) => (
            <button key={i} type="button" className={cls('r', i)} disabled={done.has(i)} onClick={() => { sfx.tap(); setSelR(i); }}>
              {ex.pairs[i].es}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RespondEx({ ex, locked, value, onChange }: ExerciseProps<'respond'>) {
  useAutoSpeak(ex.npc, 'm');
  const [showEs, setShowEs] = useState(false);
  return (
    <div className="ex">
      <h2 className="ex-title">¿Qué respondes?</h2>
      {ex.context && <p className="context">📍 {ex.context}</p>}
      <div className="chat">
        <div className="msg npc">
          <span className="avatar">🙂</span>
          <button type="button" className="bubble" onClick={() => { speakLine(ex.npc, { voice: 'm' }); setShowEs((s) => !s); }}>
            <JpLine line={ex.npc} />
            {(showEs || locked) && <span className="bubble-es">{ex.npc.es}</span>}
          </button>
          <SpeakButton line={ex.npc} voice="m" small />
        </div>
      </div>
      <p className="tap-hint">Toca el bocadillo para ver la traducción.</p>
      <JpOptions options={ex.options} answer={ex.answer} value={value} locked={locked} onChange={onChange} />
    </div>
  );
}

type ChatItem = { who: 'npc' | 'me'; line: Line };

export function ConversationEx({ ex, onChange, onMistake, onProgress }: ExerciseProps<'conversation'>) {
  const conv = ex.conversation;
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<ChatItem[]>([]);
  const [typing, setTyping] = useState(false);
  const [wrong, setWrong] = useState<Set<number>>(new Set());
  const [hint, setHint] = useState<string | null>(null);
  const [openEs, setOpenEs] = useState<Set<number>>(new Set());
  const endRef = useRef<HTMLDivElement>(null);

  const turn = conv.turns[step];
  useEffect(() => onProgress?.(step / conv.turns.length), [step, conv.turns.length, onProgress]);

  // Las líneas del interlocutor aparecen solas, con un pequeño «escribiendo…».
  useEffect(() => {
    if (!turn) {
      onChange('done');
      return;
    }
    if ('npc' in turn) {
      setTyping(true);
      const t = setTimeout(() => {
        setTyping(false);
        setLog((l) => [...l, { who: 'npc', line: turn.npc }]);
        speakLine(turn.npc, { voice: conv.partner.voice });
        setStep((s) => s + 1);
      }, step === 0 ? 600 : 1100);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [log, typing, step]);

  const choose = (i: number) => {
    if (!turn || !('me' in turn)) return;
    const opt = turn.me.options[i];
    if (i === turn.me.answer) {
      sfx.correct();
      speakLine(opt);
      setLog((l) => [...l, { who: 'me', line: opt }]);
      setWrong(new Set());
      setHint(null);
      setStep((s) => s + 1);
    } else {
      sfx.wrong();
      onMistake();
      setWrong((w) => new Set(w).add(i));
      setHint(turn.me.hint ?? 'Esa respuesta no encaja aquí. Prueba otra.');
    }
  };

  const toggleEs = (i: number) =>
    setOpenEs((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else n.add(i);
      return n;
    });

  return (
    <div className="ex ex-conv">
      <div className="scene">
        <span className="scene-avatar">{conv.partner.avatar}</span>
        <div>
          <div className="scene-name">{conv.partner.name}</div>
          <div className="scene-text">{conv.scene}</div>
        </div>
      </div>
      <div className="chat">
        {log.map((m, i) => (
          <div key={i} className={`msg ${m.who}`}>
            {m.who === 'npc' && <span className="avatar">{conv.partner.avatar}</span>}
            <button
              type="button"
              className="bubble"
              onClick={() => {
                speakLine(m.line, { voice: m.who === 'npc' ? conv.partner.voice : 'f' });
                toggleEs(i);
              }}
            >
              <JpLine line={m.line} />
              {openEs.has(i) && <span className="bubble-es">{m.line.es}</span>}
            </button>
            <SpeakButton line={m.line} voice={m.who === 'npc' ? conv.partner.voice : 'f'} small />
          </div>
        ))}
        {typing && (
          <div className="msg npc">
            <span className="avatar">{conv.partner.avatar}</span>
            <span className="bubble typing"><i /><i /><i /></span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {turn && 'me' in turn && (
        <div className="conv-choices">
          <p className="conv-ask">Tu turno: ¿qué dices?</p>
          {hint && <p className="conv-hint">💡 {hint}</p>}
          {turn.me.options.map((o, i) => (
            <button key={jpText(o) + step} type="button" className={`opt opt-jp ${wrong.has(i) ? 'wrong shake' : ''}`} disabled={wrong.has(i)} onClick={() => choose(i)}>
              <JpLine line={o} />
              {wrong.has(i) && <span className="opt-es">{o.es}</span>}
            </button>
          ))}
        </div>
      )}
      {!turn && <p className="conv-end">🎉 ¡Conversación completada! Toca cualquier mensaje para repasar su traducción.</p>}
    </div>
  );
}

export function ExerciseView(props: ExerciseProps) {
  const { ex } = props;
  switch (ex.type) {
    case 'intro': return <IntroEx {...(props as ExerciseProps<'intro'>)} />;
    case 'pickMeaning': return <PickMeaningEx {...(props as ExerciseProps<'pickMeaning'>)} />;
    case 'pickJapanese': return <PickJapaneseEx {...(props as ExerciseProps<'pickJapanese'>)} />;
    case 'listen': return <ListenEx {...(props as ExerciseProps<'listen'>)} />;
    case 'build':
    case 'dictation': return <BuildEx {...(props as ExerciseProps<'build' | 'dictation'>)} />;
    case 'trueFalse': return <TrueFalseEx {...(props as ExerciseProps<'trueFalse'>)} />;
    case 'word': return <WordEx {...(props as ExerciseProps<'word'>)} />;
    case 'fill': return <FillEx {...(props as ExerciseProps<'fill'>)} />;
    case 'match': return <MatchEx {...(props as ExerciseProps<'match'>)} />;
    case 'respond': return <RespondEx {...(props as ExerciseProps<'respond'>)} />;
    case 'conversation': return <ConversationEx {...(props as ExerciseProps<'conversation'>)} />;
  }
}

export function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.6 3 2.7-2.7-1.1-1.1-2.7 2.7-2.7-2.7-1.1 1.1 2.7 2.7-2.7 2.7 1.1 1.1 2.7-2.7 2.7 2.7 1.1-1.1z" />
    </svg>
  );
}

/** Texto para el panel de solución. */
export function lineSummary(l: Line) {
  return { jp: jpText(l), ro: roText(l), es: l.es };
}
