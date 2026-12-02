import { useState } from 'react';
import { LESSONS } from '../data';
import { KANA_LINES } from '../data/kana';
import { KANJI_LINES, kanjiLineOpen } from '../data/kanjiLine';
import { speakText } from '../services/speech';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { Sheet } from './ui';
import { unitTextStyle, unitVars } from '../engine/contrast';
import { Deferred, NeedsContent } from './Deferred';
import { readLocal, writeLocal } from '../services/storage';

/** Una línea de lectura (hiragana, katakana o kanji) tal como se pinta en el plano. */
interface ReadingLine {
  id: string;
  badge: string;
  title: string;
  titleJp: string;
  description: string;
  color: string;
  /** Ruta de sus estaciones: /kana/kh1, /kanji/kj1. */
  route: 'kana' | 'kanji';
  /** En la tabla, debajo de cada carácter: la lectura (kana) o el significado (kanji). */
  lessons: { id: string; title: string; chars: { jp: string; sub: string }[] }[];
  /** Se puede empezar ya; si no, `lockedNote` explica cuándo se abre. */
  open: (completed: Record<string, unknown>) => boolean;
  lockedNote?: string;
}

const LINES: ReadingLine[] = [
  ...KANA_LINES.map((l) => ({
    ...l,
    route: 'kana' as const,
    lessons: l.lessons.map((k) => ({ ...k, chars: k.chars.map((c) => ({ jp: c.jp, sub: c.ro })) })),
    open: () => true,
  })),
  ...KANJI_LINES.map((l, i) => ({
    ...l,
    route: 'kanji' as const,
    // El significado llega con el texto del kanji (se carga aparte): se lee al pintar la tabla.
    lessons: l.lessons.map((k) => ({ ...k, chars: k.chars.map((c) => ({ jp: c.jp, get sub() { return c.es; } })) })),
    open: (completed: Record<string, unknown>) => kanjiLineOpen(l, completed),
    lockedNote: i > 0 ? `Se abre al terminar la línea ${KANJI_LINES[i - 1].badge} (${KANJI_LINES[i - 1].title}).` : undefined,
  })),
];

type Lesson = ReadingLine['lessons'][number];
const nextLesson = (line: ReadingLine, completed: Record<string, unknown>) => line.lessons.find((l) => !completed[l.id]) ?? null;
const code = (line: ReadingLine, i: number) => `${line.badge}${String(i + 1).padStart(2, '0')}`;

/** Líneas que plegaste o desplegaste a mano: { id: plegada }. */
const FOLD_KEY = 'niponplay:kana-folded';
function readFolded(): Record<string, boolean> {
  try {
    const v: unknown = JSON.parse(readLocal(FOLD_KEY) ?? '{}');
    return v && typeof v === 'object' ? (v as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

/** Líneas de hiragana, katakana y kanji en el plano: opcionales y en paralelo a la ruta. */
export function KanaLines() {
  const { progress } = useStore();
  const [open, setOpen] = useState<{ line: ReadingLine; lesson: Lesson; i: number } | null>(null);
  const [chart, setChart] = useState<ReadingLine | null>(null);
  const [folded, setFolded] = useState<Record<string, boolean>>(() => {
    // Empiezan plegadas para no tapar la ruta: las terminadas, las bloqueadas y, si ya has
    // empezado la ruta principal, las que aún no has empezado. Las que estás haciendo, abiertas.
    // Lo que hayas plegado o desplegado a mano se respeta en la siguiente visita.
    const onRoute = LESSONS.some((l) => progress.completed[l.id]);
    const saved = readFolded();
    const out: Record<string, boolean> = {};
    for (const l of LINES) {
      const started = l.lessons.some((k) => progress.completed[k.id]);
      out[l.id] = saved[l.id] ?? (!l.open(progress.completed) || !nextLesson(l, progress.completed) || (!started && onRoute));
    }
    return out;
  });
  const toggle = (id: string) =>
    setFolded((f) => {
      const next = { ...f, [id]: !f[id] };
      writeLocal(FOLD_KEY, JSON.stringify({ ...readFolded(), [id]: next[id] }));
      return next;
    });

  return (
    <>
      <p className="kana-lines-intro muted small">
        <span lang="ja">かな・漢字</span> · Líneas opcionales para aprender a leer. Puedes hacerlas cuando quieras, a la vez que la ruta.{' '}
        <button type="button" className="text-link" onClick={() => navigate('/basicos')}>
          ¿Hiragana, katakana, kanji? Te lo explicamos
        </button>
      </p>
      {LINES.map((line) => {
        const open = line.open(progress.completed);
        const next = open ? nextLesson(line, progress.completed) : null;
        const done = line.lessons.filter((l) => progress.completed[l.id]).length;
        const isFolded = folded[line.id];
        return (
          <section key={line.id} className={`line line-kana ${isFolded ? 'line-folded' : ''}`} style={unitVars(line.color)}>
            <header className="line-head">
              <span className="line-badge" lang="ja">{line.badge}</span>
              <div className="grow">
                <div className="line-name">
                  Línea <span lang="ja">{line.badge}</span> · <span lang="ja">{line.titleJp}</span>
                </div>
                <h2>
                  {/* Toda la cabecera pliega la línea: el botón se estira por encima con ::after. */}
                  <button type="button" className="line-fold" onClick={() => toggle(line.id)} aria-expanded={!isFolded}>
                    {line.title}
                    <span className="line-fold-meta muted">
                      {!open && '🔒 '}
                      {done}/{line.lessons.length} <span aria-hidden="true">{isFolded ? '▾' : '▴'}</span>
                    </span>
                  </button>
                </h2>
                {!isFolded && <p className="muted small">{line.description}</p>}
                {!isFolded && !open && line.lockedNote && <p className="line-locked small">🔒 {line.lockedNote}</p>}
              </div>
              <button type="button" className="guide-link" onClick={() => setChart(line)}>
                Tabla
              </button>
            </header>
            {!isFolded && (
              <ol className="stations">
                {line.lessons.map((lesson, i) => {
                  const state = progress.completed[lesson.id] ? 'done' : next?.id === lesson.id ? 'current' : 'locked';
                  return (
                    <li key={lesson.id} className={`station station-${state}`}>
                      <div className="station-row">
                        <span className="station-dot" aria-hidden="true">
                          {state === 'done' ? '✓' : ''}
                        </span>
                        <button
                          type="button"
                          className="station-body"
                          disabled={state === 'locked'}
                          onClick={() => (state === 'current' ? navigate(`/${line.route}/${lesson.id}`) : setOpen({ line, lesson, i }))}
                        >
                          <span className="station-code" lang="ja">{code(line, i)}</span>
                          <span className="grow">
                            <strong>{lesson.title}</strong>
                            <small lang="ja">{lesson.chars.map((c) => c.jp).join(' ')}</small>
                          </span>
                          {state === 'current' && <span className="station-go">Empezar</span>}
                          {state === 'done' && <span className="station-best">{Math.round(progress.completed[lesson.id].best * 100)}%</span>}
                          {state === 'locked' && <span className="station-lock" aria-label="Bloqueada">—</span>}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </section>
        );
      })}

      {open && (
        <Sheet onClose={() => setOpen(null)}>
          <div className="sheet-kicker" style={unitTextStyle(open.line.color)} lang="ja">
            {code(open.line, open.i)} · {open.line.titleJp}
          </div>
          <h3>{open.lesson.title}</h3>
          <p className="kana-sheet-chars" lang="ja">{open.lesson.chars.map((c) => c.jp).join(' ')}</p>
          <p className="muted small">
            Completada {progress.completed[open.lesson.id]?.times ?? 0} {progress.completed[open.lesson.id]?.times === 1 ? 'vez' : 'veces'} · mejor precisión{' '}
            {Math.round((progress.completed[open.lesson.id]?.best ?? 0) * 100)}%
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              setOpen(null);
              navigate(`/${open.line.route}/${open.lesson.id}`);
            }}
          >
            Repetir lección
          </button>
        </Sheet>
      )}

      {chart && (
        <Deferred loading={null} failed={null}>
          <NeedsContent>
            <KanaChart line={chart} onClose={() => setChart(null)} />
          </NeedsContent>
        </Deferred>
      )}
    </>
  );
}

/** Tabla de la línea: lo aprendido en color, lo pendiente atenuado. Tocar un kana lo pronuncia. */
function KanaChart({ line, onClose }: { line: ReadingLine; onClose: () => void }) {
  const { progress, audioOn } = useStore();
  // Un kanji suelto tiene varias lecturas: no se pronuncia.
  const speaks = audioOn && line.route === 'kana';
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={unitTextStyle(line.color)} lang="ja">
        {line.titleJp}
      </div>
      <h3>{line.route === 'kana' ? `Tabla de ${line.title.toLowerCase()}` : line.title}</h3>
      <div className={`kana-chart ${line.route === 'kanji' ? 'kanji-chart' : ''}`}>
        {line.lessons.map((lesson) => (
          <div key={lesson.id} className={`kana-chart-row ${progress.completed[lesson.id] ? 'learned' : ''}`}>
            {lesson.chars.map((c) => (
              <button key={c.jp} type="button" className="kana-chart-cell" onClick={() => speaks && void speakText(c.jp)}>
                <span lang="ja">{c.jp}</span>
                <small>{c.sub}</small>
              </button>
            ))}
          </div>
        ))}
      </div>
      {speaks && <p className="tap-hint">Toca un carácter para oírlo.</p>}
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}
