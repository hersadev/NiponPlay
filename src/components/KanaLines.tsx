import { useState } from 'react';
import { LESSONS } from '../data';
import { KANA_LINES, nextKanaLesson, type KanaLesson, type KanaLine } from '../data/kana';
import { speakText } from '../services/speech';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { Sheet } from './ui';
import { unitTextStyle, unitVars } from '../engine/contrast';

const code = (line: KanaLine, i: number) => `${line.badge}${String(i + 1).padStart(2, '0')}`;

/** Líneas de hiragana y katakana en el plano: opcionales y en paralelo a la ruta. */
export function KanaLines() {
  const { progress } = useStore();
  const [open, setOpen] = useState<{ line: KanaLine; lesson: KanaLesson; i: number } | null>(null);
  const [chart, setChart] = useState<KanaLine | null>(null);
  const [folded, setFolded] = useState<Record<string, boolean>>(() => {
    // Empiezan plegadas para no tapar la ruta: las terminadas y, si ya has empezado
    // la ruta principal, las que aún no has empezado. Las que estás haciendo, abiertas.
    const onRoute = LESSONS.some((l) => progress.completed[l.id]);
    const out: Record<string, boolean> = {};
    for (const l of KANA_LINES) {
      const started = l.lessons.some((k) => progress.completed[k.id]);
      out[l.id] = !nextKanaLesson(l, progress.completed) || (!started && onRoute);
    }
    return out;
  });

  return (
    <>
      <p className="kana-lines-intro muted small">
        <span lang="ja">かな</span> · Líneas opcionales para aprender a leer. Puedes hacerlas cuando quieras, a la vez que la ruta.{' '}
        <button type="button" className="text-link" onClick={() => navigate('/basicos')}>
          ¿Hiragana, katakana, kanji? Te lo explicamos
        </button>
      </p>
      {KANA_LINES.map((line) => {
        const next = nextKanaLesson(line, progress.completed);
        const done = line.lessons.filter((l) => progress.completed[l.id]).length;
        const isFolded = folded[line.id];
        return (
          <section key={line.id} className="line line-kana" style={unitVars(line.color)}>
            <header className="line-head">
              <span className="line-badge" lang="ja">{line.badge}</span>
              <div className="grow">
                <div className="line-name">
                  Línea <span lang="ja">{line.badge}</span> · <span lang="ja">{line.titleJp}</span>
                </div>
                <h2>{line.title}</h2>
                <p className="muted small">{line.description}</p>
              </div>
              <button type="button" className="guide-link" onClick={() => setChart(line)}>
                Tabla
              </button>
            </header>
            <button type="button" className="line-progress line-fold muted small" onClick={() => setFolded((f) => ({ ...f, [line.id]: !isFolded }))} aria-expanded={!isFolded}>
              {done}/{line.lessons.length} estaciones · {isFolded ? 'mostrar ▾' : 'ocultar ▴'}
            </button>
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
                          onClick={() => (state === 'current' ? navigate(`/kana/${lesson.id}`) : setOpen({ line, lesson, i }))}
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
              navigate(`/kana/${open.lesson.id}`);
            }}
          >
            Repetir lección
          </button>
        </Sheet>
      )}

      {chart && <KanaChart line={chart} onClose={() => setChart(null)} />}
    </>
  );
}

/** Tabla de la línea: lo aprendido en color, lo pendiente atenuado. Tocar un carácter lo pronuncia. */
function KanaChart({ line, onClose }: { line: KanaLine; onClose: () => void }) {
  const { progress, audioOn } = useStore();
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={unitTextStyle(line.color)} lang="ja">
        {line.titleJp}
      </div>
      <h3>Tabla de {line.title.toLowerCase()}</h3>
      <div className="kana-chart">
        {line.lessons.map((lesson) => (
          <div key={lesson.id} className={`kana-chart-row ${progress.completed[lesson.id] ? 'learned' : ''}`}>
            {lesson.chars.map((c) => (
              <button key={c.jp} type="button" className="kana-chart-cell" onClick={() => audioOn && void speakText(c.jp)}>
                <span lang="ja">{c.jp}</span>
                <small>{c.ro}</small>
              </button>
            ))}
          </div>
        ))}
      </div>
      {audioOn && <p className="tap-hint">Toca un carácter para oírlo.</p>}
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}
