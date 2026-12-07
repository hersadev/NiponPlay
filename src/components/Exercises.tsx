import { useEffect, useMemo, useRef, useState } from 'react';
import { KANA_LINES } from '../data/kana';
import { jpText, roText, wordTokens } from '../data/line';
import { spokenMatches } from '../engine/answer';
import { PARTICLES } from '../engine/lessonBuilder';
import { shuffle } from '../engine/random';
import { katakanaWords } from '../engine/script';
import { toKana } from '../engine/romaji';
import { sfx } from '../services/feedback';
import { scrollAboveFooter } from '../services/scroll';
import { recognitionMessage, recognize, RecognitionError } from '../services/recognition';
import { speakLine, speakText, speakToken, whenQuiet } from '../services/speech';
import { useStore } from '../state/store';
import type { Exercise, Line, Token, Voice } from '../types';
import { JpLine, JpWord, SpeakButton, SpeakerIcon } from './ui';

type Of<T extends Exercise['type']> = Extract<Exercise, { type: T }>;

export interface ExerciseProps<T extends Exercise['type'] = Exercise['type']> {
  ex: Of<T>;
  /** Ya se ha comprobado: no se puede cambiar la respuesta. */
  locked: boolean;
  value: unknown;
  onChange: (v: unknown) => void;
  /** Un fallo dentro de un ejercicio que se corrige solo, con las frases que se confundieron. */
  onMistake: (phraseIds: (string | undefined)[]) => void;
  /** Avance dentro de un ejercicio largo (0–1), para la barra de progreso. */
  onProgress?: (v: number) => void;
  /** «No puedo escuchar ahora»: pausa el audio y cambia la escucha por lectura. */
  onSkipAudio?: () => void;
  /** «No puedo hablar ahora»: pausa el micrófono y cambia el ejercicio de hablar. */
  onSkipMic?: () => void;
  /** Pistas que se pueden pedir en un ejercicio de escribir (por defecto, todas). */
  hintLimit?: number;
  /** Se ha pedido una pista (cada una cuenta una sola vez por ejercicio). */
  onHint?: () => void;
}

function useAutoSpeak(line: Line | null, voice: Voice = 'f') {
  const { audioOn } = useStore();
  useEffect(() => {
    if (!line || !audioOn) return;
    const t = setTimeout(() => speakLine(line, { voice }), 250);
    return () => clearTimeout(t);
    // Solo al mostrar el ejercicio.
  }, [line]);
}

/** Opción marcada: para aria-pressed, que dice al lector de pantalla cuál está elegida. */
const isPicked = (i: number | string, value: unknown) => value === i;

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
        {!ex.phrase.note?.includes('katakana') && <KatakanaHint line={ex.phrase} />}
      </div>
    </div>
  );
}

/**
 * Explica por qué una palabra está en katakana, mientras no se haya terminado la línea ア
 * (después ya se sabe). Es la duda más habitual de quien empieza: «¿por qué esto se ve distinto?».
 */
function KatakanaHint({ line }: { line: Line }) {
  const { progress } = useStore();
  const words = katakanaWords(line);
  const katakana = KANA_LINES.find((l) => l.id === 'katakana')!;
  if (!words.length || katakana.lessons.every((k) => progress.completed[k.id])) return null;
  return (
    <p className="intro-note intro-script">
      <span className="script-tag script-katakana">Katakana</span>{' '}
      <span lang="ja">{words.join('・')}</span> {words.length > 1 ? 'están' : 'está'} en katakana: así se escriben las palabras que vienen de otros idiomas y
      los nombres extranjeros.
    </p>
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
          <button key={o} type="button" className={optionClass(o, value, ex.answer, locked)} aria-pressed={isPicked(o, value)} disabled={locked} onClick={() => { sfx.tap(); onChange(o); }}>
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
          aria-pressed={isPicked(i, value)}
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
      <span className="jp" lang="ja"><JpWord t={t} /></span>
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
      <div className={`answer-area ${locked ? 'locked' : ''}`} role="group" aria-label="Tu respuesta (toca una ficha para quitarla)">
        {chosenIdx.current.map((i, pos) => (
          <button key={`${i}-${pos}`} type="button" className="tile" onClick={() => remove(pos)}>
            <TileView t={tiles[i]} />
          </button>
        ))}
      </div>
      <div className="bank" role="group" aria-label="Fichas">
        {tiles.map((t, i) => {
          const used = chosenIdx.current.includes(i);
          return (
            <button key={i} type="button" className={`tile ${used ? 'tile-used' : ''}`} aria-pressed={used} disabled={used || locked} onClick={() => add(i)}>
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
          <button key={label} type="button" className={optionClass(String(v), value === null || value === undefined ? value : String(value), String(ex.answer), locked)} aria-pressed={value === v} disabled={locked} onClick={() => { sfx.tap(); onChange(v); }}>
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
            aria-pressed={isPicked(o.jp, value)}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              speakToken(o);
              onChange(o.jp);
            }}
          >
            <span className="jp" lang="ja"><JpWord t={o} /></span>
            {progress.settings.romaji && <span className="ro">{o.ro}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FillEx({ ex, locked, value, onChange }: ExerciseProps<'fill'>) {
  const { progress } = useStore();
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
          <button
            key={o}
            type="button"
            className={optionClass(o, value, answer, locked) + ' opt-particle'}
            aria-pressed={isPicked(o, value)}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              speakToken({ jp: o, ro: PARTICLES[o] });
              onChange(o);
            }}
          >
            <span className="jp" lang="ja">{o}</span>
            {progress.settings.romaji && <span className="ro">{PARTICLES[o]}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MatchEx({ ex, onChange, onMistake }: ExerciseProps<'match'>) {
  const kana = !!ex.kana;
  const left = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((_, i) => i)), [ex]);
  const [selL, setSelL] = useState<number | null>(null);
  const [selR, setSelR] = useState<number | null>(null);
  const [done, setDone] = useState<Set<number>>(new Set());
  const [bad, setBad] = useState<[number, number] | null>(null);
  // Lo que oye el lector de pantalla tras cada intento (las parejas no pasan por el veredicto de abajo).
  // `n` cambia en cada intento: el texto va en un nodo nuevo, y así se anuncia aunque se repita
  // (dos fallos seguidos dicen lo mismo, y un cambio de texto idéntico no se lee).
  const [said, setSaid] = useState({ text: '', n: 0 });
  const say = (text: string) => setSaid((s) => ({ text, n: s.n + 1 }));
  const badTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(badTimer.current), []);

  useEffect(() => {
    if (selL === null || selR === null) return;
    if (selL === selR) {
      sfx.correct();
      const next = new Set(done).add(selL);
      setDone(next);
      say(next.size === ex.pairs.length ? 'Pareja correcta. Todas unidas.' : `Pareja correcta. Quedan ${ex.pairs.length - next.size}.`);
      if (next.size === ex.pairs.length) onChange('done');
    } else {
      sfx.wrong();
      // Se confundieron dos frases: cuenta como fallo de las dos.
      onMistake([ex.pairs[selL].phraseId, ex.pairs[selR].phraseId]);
      setBad([selL, selR]);
      say('No son pareja. Prueba otra vez.');
      // Un fallo nuevo reinicia la marca roja; al salir del ejercicio no queda pendiente.
      clearTimeout(badTimer.current);
      badTimer.current = setTimeout(() => setBad(null), 500);
    }
    setSelL(null);
    setSelR(null);
    // Solo al elegir una pareja.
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
            <button
              key={i}
              type="button"
              className={cls('l', i) + (kana ? ' match-kana' : '')}
              aria-pressed={selL === i}
              disabled={done.has(i)}
              onClick={() => {
                // En kana, oírlo daría la respuesta.
                if (kana) sfx.tap();
                else speakLine(ex.pairs[i].jp);
                setSelL(i);
              }}
            >
              <JpLine line={ex.pairs[i].jp} size={kana ? 'lg' : 'sm'} romaji={kana ? false : undefined} kanji={!kana} />
            </button>
          ))}
        </div>
        <div className="match-col">
          {right.map((i) => (
            <button key={i} type="button" className={cls('r', i)} aria-pressed={selR === i} disabled={done.has(i)} onClick={() => { sfx.tap(); setSelR(i); }}>
              {ex.pairs[i].es}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        <span key={said.n}>{said.text}</span>
      </p>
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
  // Cuenta los fallos para que la pista vaya en un nodo nuevo cada vez y se anuncie aunque se repita.
  const [misses, setMisses] = useState(0);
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
      let cancelled = false;
      const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
      // Contesta cuando ha terminado de sonar tu frase, tras una pausa breve.
      void Promise.all([sleep(step === 0 ? 600 : 1100), whenQuiet().then(() => sleep(350))]).then(() => {
        if (cancelled) return;
        setTyping(false);
        setLog((l) => [...l, { who: 'npc', line: turn.npc }]);
        speakLine(turn.npc, { voice: conv.partner.voice });
        setStep((s) => s + 1);
      });
      return () => {
        cancelled = true;
      };
    }
    // Solo al avanzar de paso.
  }, [step]);

  // Se baja hasta el final del ejercicio (último mensaje y, si toca, las respuestas) sin que lo tape la barra de abajo.
  useEffect(() => {
    scrollAboveFooter(endRef.current);
  }, [log, typing, step, hint]);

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
      onMistake([turn.me.phraseId]);
      setWrong((w) => new Set(w).add(i));
      setHint(turn.me.hint ?? 'Esa respuesta no encaja aquí. Prueba otra.');
      setMisses((n) => n + 1);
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
      </div>

      {turn && 'me' in turn && (
        <div className="conv-choices">
          <p className="conv-ask">Tu turno: ¿qué dices?</p>
          {hint && <p className="conv-hint" aria-hidden="true">💡 {hint}</p>}
          {/* Siempre montada (posición absoluta: no ocupa hueco) para que el lector anuncie la pista. */}
          <p className="sr-only" aria-live="polite">
            <span key={misses}>{hint ?? ''}</span>
          </p>
          {turn.me.options.map((o, i) => (
            <button key={jpText(o) + step} type="button" className={`opt opt-jp ${wrong.has(i) ? 'wrong shake' : ''}`} disabled={wrong.has(i)} onClick={() => choose(i)}>
              <JpLine line={o} />
              {wrong.has(i) && <span className="opt-es">{o.es}</span>}
            </button>
          ))}
        </div>
      )}
      {!turn && <p className="conv-end">🎉 ¡Conversación completada! Toca cualquier mensaje para repasar su traducción.</p>}
      <div ref={endRef} />
    </div>
  );
}

/** Kana pequeños que van pegados al anterior (きょ, しゃ…): forman una sola sílaba. */
const SMALL_KANA = /^[ゃゅょぁぃぅぇぉャュョァィゥェォ]$/;

/** Primera sílaba de una palabra en kana y en romaji, para la pista de «primeras letras». */
function firstSyllable(t: Token): { jp: string; rest: number; ro: string } {
  const chars = [...t.jp];
  const n = chars.length > 1 && SMALL_KANA.test(chars[1]) ? 2 : 1;
  return { jp: chars.slice(0, n).join(''), rest: chars.length - n, ro: /^[^aiueo]*[aiueo]?/.exec(t.ro)?.[0] ?? '' };
}

type WriteHint = 'start' | 'listen' | 'words';

export function WriteEx({ ex, locked, onChange, hintLimit = Infinity, onHint }: ExerciseProps<'write'>) {
  const { audioOn, progress } = useStore();
  const [text, setText] = useState('');
  const [hints, setHints] = useState<Set<WriteHint>>(new Set());
  const composing = useRef(false);
  /** El texto al momento, para añadir fichas seguidas sin esperar a que se pinte. */
  const latest = useRef('');
  const input = useRef<HTMLInputElement>(null);
  const words = useMemo(() => wordTokens(ex.line), [ex.line]);
  // Desordenadas una sola vez: si cambiaran al reabrirlas, sería un ejercicio distinto.
  const shuffled = useMemo(() => {
    if (words.length < 2) return words;
    const order = shuffle(words);
    return order.every((t, i) => t === words[i]) ? [...words].reverse() : order;
  }, [words]);
  useEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);

  /** Una pista se puede pedir si ya se pidió (volver a escuchar no cuesta) o si quedan. */
  const can = (h: WriteHint) => hints.has(h) || hints.size < hintLimit;
  const show = (h: WriteHint) => {
    if (!can(h)) return;
    if (h !== 'listen') sfx.tap();
    if (!hints.has(h)) onHint?.();
    setHints((s) => new Set(s).add(h));
  };

  // El romaji se convierte en kana al escribirlo; lo que llega del teclado japonés se deja tal cual.
  const set = (raw: string) => {
    const v = composing.current ? raw : toKana(raw, { final: false });
    latest.current = v;
    setText(v);
    onChange(v.trim() ? toKana(v) : null);
  };

  return (
    <div className="ex">
      <h2 className="ex-title">Escríbelo en japonés</h2>
      <p className="prompt-es">«{ex.line.es}»</p>
      <input
        ref={input}
        className="write-input"
        lang="ja"
        value={text}
        disabled={locked}
        placeholder="にほんご"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="done"
        aria-label="Tu respuesta en japonés"
        onCompositionStart={() => {
          composing.current = true;
        }}
        onCompositionEnd={(e) => {
          composing.current = false;
          set(e.currentTarget.value);
        }}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key !== 'Enter' || e.nativeEvent.isComposing) return;
          e.preventDefault();
          document.querySelector<HTMLButtonElement>('.session-foot .btn:not(:disabled)')?.click();
        }}
      />
      <p className="tap-hint">
        Con el teclado japonés, o en romaji: <i>konnichiha</i> se convierte en こんにちは. Puedes usar kana, kanji o las dos cosas.
      </p>

      {!locked && (
        <div className="write-hints">
          <span className="write-hints-label">
            {hintLimit === 1
              ? hints.size
                ? 'En el repaso solo hay una pista por ejercicio.'
                : '¿No te sale? En el repaso puedes pedir una pista:'
              : '¿No te sale? Pide una pista (cada una resta un poco de puntos):'}
          </span>
          <div className="write-hints-buttons">
            <button type="button" className="chip" disabled={hints.has('start') || !can('start')} onClick={() => show('start')}>
              <span lang="ja">あ…</span> Primeras letras
            </button>
            {audioOn && (
              <button
                type="button"
                className="chip"
                disabled={!can('listen')}
                onClick={() => {
                  show('listen');
                  speakLine(ex.line);
                }}
              >
                <SpeakerIcon /> Escuchar
              </button>
            )}
            {words.length > 1 && (
              <button type="button" className="chip" disabled={hints.has('words') || !can('words')} onClick={() => show('words')}>
                🧩 Ver las palabras
              </button>
            )}
          </div>
        </div>
      )}
      {/* Siempre montada: así el lector de pantalla anuncia cada pista al aparecer. */}
      <div aria-live="polite">
        {hints.has('start') && (
          <p className="write-skeleton" aria-label={`${words.length} ${words.length === 1 ? 'palabra' : 'palabras'}, empiezan por: ${words.map((t) => firstSyllable(t).jp).join(', ')}`}>
            {words.map((t, i) => {
              const s = firstSyllable(t);
              return (
                <span key={i} className="write-skeleton-word">
                  <span className="jp" lang="ja">{s.jp}{'＿'.repeat(s.rest)}</span>
                  {progress.settings.romaji && <span className="ro">{s.ro}{s.rest ? '…' : ''}</span>}
                </span>
              );
            })}
          </p>
        )}
        {hints.has('words') && !locked && (
          <div className="write-words" role="group" aria-label="Palabras de la frase, desordenadas (toca una para añadirla)">
            {shuffled.map((t, i) => (
              <button
                key={i}
                type="button"
                className="tile"
                onClick={() => {
                  speakToken(t);
                  set(latest.current + t.jp);
                }}
              >
                <span className="jp" lang="ja">{t.jp}</span>
                {progress.settings.romaji && <span className="ro">{t.ro}</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function SpeakEx({ ex, value, onChange, onSkipMic }: ExerciseProps<'speak'>) {
  const { audioOn } = useStore();
  const [state, setState] = useState<'idle' | 'listening' | 'ok' | 'miss' | 'error'>('idle');
  const [heard, setHeard] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tries, setTries] = useState(0);
  const rec = useRef<{ abort: () => void } | null>(null);
  const done = value === 'done';
  useEffect(() => () => rec.current?.abort(), []);

  const listen = () => {
    if (state === 'listening') {
      rec.current?.abort();
      return;
    }
    setState('listening');
    setHeard(null);
    setError(null);
    const r = recognize();
    rec.current = r;
    r.result.then(
      (alts) => {
        setHeard(alts[0]);
        setTries((n) => n + 1);
        if (spokenMatches(ex.line, alts)) {
          sfx.correct();
          setState('ok');
          onChange('done');
        } else {
          sfx.wrong();
          setState('miss');
        }
      },
      (err: unknown) => {
        const code = err instanceof RecognitionError ? err.code : '';
        if (code === 'aborted') return setState('idle');
        if (code === 'mic-ready') {
          setError(recognitionMessage(code));
          return setState('idle');
        }
        setTries((n) => n + 1);
        setError(recognitionMessage(code));
        setState('error');
      },
    );
  };

  return (
    <div className="ex">
      <h2 className="ex-title">Dilo en voz alta</h2>
      <div className="prompt-line center">
        {audioOn && <SpeakButton line={ex.line} />}
        <JpLine line={ex.line} size="lg" />
      </div>
      <p className="prompt-es center">«{ex.line.es}»</p>
      <div className="listen-buttons">
        <button
          type="button"
          className={`listen-btn mic-btn ${state === 'listening' ? 'mic-on' : ''}`}
          onClick={listen}
          disabled={done}
          aria-label={state === 'listening' ? 'Dejar de escuchar' : 'Hablar'}
        >
          <MicIcon />
        </button>
      </div>
      <p className={`mic-status ${state}`} aria-live="polite">
        {state === 'idle' && !done && (error ?? 'Toca el micrófono y di la frase.')}
        {state === 'listening' && 'Te escucho…'}
        {state === 'ok' && <>◯ ¡Bien dicho!{heard && <> Has dicho «<span lang="ja">{heard}</span>».</>}</>}
        {state === 'miss' && (
          <>
            No ha sonado igual. He entendido «<span lang="ja">{heard}</span>». Inténtalo otra vez.
          </>
        )}
        {state === 'error' && error}
      </p>
      {!done && tries >= 2 && (
        <button type="button" className="btn btn-ghost btn-block btn-sm" onClick={() => onChange('done')}>
          Seguir sin decirlo
        </button>
      )}
      {!done && onSkipMic && (
        <button type="button" className="skip-audio" onClick={onSkipMic}>
          <MicOffIcon /> No puedo hablar ahora
        </button>
      )}
    </div>
  );
}

export function KanaIntroEx({ ex }: ExerciseProps<'kanaIntro'>) {
  const { audioOn } = useStore();
  return (
    <div className="ex ex-intro">
      <div className="ex-kicker"><span lang="ja">新</span> {ex.chars.length > 1 ? 'Caracteres nuevos' : 'Carácter nuevo'}</div>
      <div className="kana-cards">
        {ex.chars.map((c) => (
          <button key={c.jp} type="button" className="kana-card" onClick={() => audioOn && void speakText(c.jp)} disabled={!audioOn}>
            <span className="kana-glyph" lang="ja">{c.jp}</span>
            <span className="kana-ro">{c.ro}</span>
          </button>
        ))}
      </div>
      {audioOn && <p className="tap-hint">Toca cada uno para oírlo.</p>}
      {ex.note && <p className="intro-note">💡 {ex.note}</p>}
    </div>
  );
}

export function KanaEx({ ex, locked, value, onChange, onSkipAudio }: ExerciseProps<'kana'>) {
  const listening = ex.mode === 'listen';
  useAutoSpeak(listening ? ex.line : null);
  const pickKana = ex.mode === 'find' || listening;
  const title = {
    read: '¿Cómo se lee?',
    word: '¿Cómo se lee esta palabra?',
    find: 'Busca el carácter',
    listen: '¿Qué has oído?',
  }[ex.mode];
  return (
    <div className="ex">
      <h2 className="ex-title">{title}</h2>
      {ex.mode === 'find' && <p className="kana-prompt-ro">«{ex.line.tokens[0].ro}»</p>}
      {(ex.mode === 'read' || ex.mode === 'word') && (
        <p className={`kana-prompt ${ex.mode === 'word' ? 'kana-prompt-word' : ''}`} lang="ja">
          {ex.line.tokens[0].jp}
        </p>
      )}
      {listening && (
        <div className="listen-buttons">
          <button type="button" className="listen-btn" onClick={() => speakLine(ex.line)} aria-label="Escuchar">
            <SpeakerIcon />
          </button>
          <button type="button" className="listen-btn listen-slow" onClick={() => speakLine(ex.line, { slow: true })} aria-label="Escuchar despacio">
            🐢
          </button>
        </div>
      )}
      <div className={`opts ${pickKana ? 'opts-kana' : 'opts-romaji'}`}>
        {ex.options.map((o) => (
          <button
            key={o}
            type="button"
            className={optionClass(o, value, ex.answer, locked) + (pickKana ? ' opt-kana' : '')}
            aria-pressed={isPicked(o, value)}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              onChange(o);
            }}
          >
            <span lang={pickKana ? 'ja' : undefined}>{o}</span>
          </button>
        ))}
      </div>
      {listening && !locked && onSkipAudio && (
        <button type="button" className="skip-audio" onClick={onSkipAudio}>
          <MutedIcon /> No puedo escuchar ahora
        </button>
      )}
    </div>
  );
}

export function KanjiIntroEx({ ex }: ExerciseProps<'kanjiIntro'>) {
  const { audioOn, progress } = useStore();
  return (
    <div className="ex ex-intro">
      <div className="ex-kicker"><span lang="ja">新</span> {ex.chars.length > 1 ? 'Kanji nuevos' : 'Kanji nuevo'}</div>
      <div className="kanji-cards">
        {ex.chars.map((c) => (
          <div key={c.jp} className="kanji-card">
            <span className="kanji-glyph" lang="ja">{c.jp}</span>
            <div className="kanji-info">
              <strong>{c.es}</strong>
              <dl className="kanji-readings">
                {c.on && (
                  <div>
                    <dt>on</dt>
                    <dd lang="ja">{c.on}</dd>
                  </div>
                )}
                {c.kun && (
                  <div>
                    <dt>kun</dt>
                    <dd lang="ja">{c.kun}</dd>
                  </div>
                )}
              </dl>
              {c.example && (
                <button
                  type="button"
                  className="kanji-example"
                  onClick={() => audioOn && void speakText(c.example!.kana)}
                  disabled={!audioOn}
                >
                  <span lang="ja">{c.example.jp}</span> <span lang="ja" className="muted">({c.example.kana}{progress.settings.romaji ? ` · ${c.example.ro}` : ''})</span>{' '}
                  <span className="muted">{c.example.es}</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
      {audioOn && <p className="tap-hint">Toca una palabra de ejemplo para oírla.</p>}
      {ex.note && <p className="intro-note">💡 {ex.note}</p>}
    </div>
  );
}

export function KanjiEx({ ex, locked, value, onChange }: ExerciseProps<'kanji'>) {
  const { progress } = useStore();
  const title = { meaning: '¿Qué significa?', find: 'Busca el kanji', reading: '¿Cómo se lee esta palabra?' }[ex.mode];
  const pickKanji = ex.mode === 'find';
  return (
    <div className="ex">
      <h2 className="ex-title">{title}</h2>
      {ex.mode === 'find' ? (
        <p className="kana-prompt-ro">«{ex.prompt}»</p>
      ) : (
        <p className={`kana-prompt ${ex.mode === 'reading' && ex.prompt.length > 1 ? 'kana-prompt-word' : ''}`} lang="ja">
          {ex.prompt}
        </p>
      )}
      {ex.hint && <p className="kanji-hint muted center">{ex.hint}</p>}
      <div className={`opts ${pickKanji ? 'opts-kana' : 'opts-romaji'}`}>
        {ex.options.map((o, i) => (
          <button
            key={o}
            type="button"
            className={optionClass(o, value, ex.answer, locked) + (pickKanji ? ' opt-kana' : '')}
            aria-pressed={isPicked(o, value)}
            disabled={locked}
            onClick={() => {
              sfx.tap();
              onChange(o);
            }}
          >
            <span lang={ex.mode === 'meaning' ? undefined : 'ja'}>{o}</span>
            {ex.optionsRo && progress.settings.romaji && <small className="opt-ro">{ex.optionsRo[i]}</small>}
          </button>
        ))}
      </div>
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
    case 'write': return <WriteEx {...(props as ExerciseProps<'write'>)} />;
    case 'speak': return <SpeakEx {...(props as ExerciseProps<'speak'>)} />;
    case 'kanaIntro': return <KanaIntroEx {...(props as ExerciseProps<'kanaIntro'>)} />;
    case 'kana': return <KanaEx {...(props as ExerciseProps<'kana'>)} />;
    case 'kanjiIntro': return <KanjiIntroEx {...(props as ExerciseProps<'kanjiIntro'>)} />;
    case 'kanji': return <KanjiEx {...(props as ExerciseProps<'kanji'>)} />;
  }
}

export function MutedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.6 3 2.7-2.7-1.1-1.1-2.7 2.7-2.7-2.7-1.1 1.1 2.7 2.7-2.7 2.7 1.1 1.1 2.7-2.7 2.7 2.7 1.1-1.1z" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z" />
    </svg>
  );
}

export function MicOffIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M19 11h-2c0 .74-.16 1.44-.45 2.07l1.47 1.47A6.96 6.96 0 0 0 19 11zm-4 .17V5a3 3 0 0 0-5.94-.6L15 10.34v.83zM4.27 3 3 4.27l6 6V11a3 3 0 0 0 4.38 2.65l1.53 1.53A5 5 0 0 1 7 11H5a7 7 0 0 0 6 6.92V21h2v-3.08a6.9 6.9 0 0 0 2.9-1.07L19.73 21 21 19.73 4.27 3z" />
    </svg>
  );
}

/** Texto para el panel de solución. */
export function lineSummary(l: Line) {
  return { jp: jpText(l), ro: roText(l), es: l.es };
}
