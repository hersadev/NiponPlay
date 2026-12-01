import { useEffect, useState } from 'react';
import { SpeakerIcon, Toggle } from '../components/ui';
import { LESSONS } from '../data';
import { REGISTER, REGISTER_TIPS, SAMPLE, SCRIPTS, SITUATIONS, SOUNDS, SYMBOLS, type ScriptInfo } from '../data/basics';
import { KANA_LINES } from '../data/kana';
import type { Settings } from '../engine/progress';
import { speakText } from '../services/speech';
import { goBack, navigate } from '../state/router';
import { useStore } from '../state/store';

/** Etiqueta de color con el nombre de un sistema de escritura. */
export function ScriptTag({ id }: { id: ScriptInfo['id'] }) {
  const s = SCRIPTS.find((x) => x.id === id)!;
  return <span className={`script-tag script-${id}`}>{s.name}</span>;
}

/** Los tres sistemas de escritura (y el romaji) en tarjetas. */
export function ScriptCards({ compact }: { compact?: boolean }) {
  return (
    <div className={`script-cards ${compact ? 'compact' : ''}`}>
      {SCRIPTS.map((s) => (
        <div key={s.id} className={`script-card script-${s.id}`}>
          <div className="script-card-head">
            <span className="script-sample" lang={s.id === 'romaji' ? undefined : 'ja'}>{s.sample}</span>
            <span>
              <strong>{s.name}</strong> <small lang="ja">{s.jp}</small>
            </span>
          </div>
          <p className="script-use">{s.use}</p>
          {!compact && <p className="muted small">{s.detail}</p>}
        </div>
      ))}
    </div>
  );
}

/** Pantalla para quien nunca ha visto japonés: cómo se escribe, qué usar y cuándo. */
export function Basics() {
  const { progress, update, audioOn } = useStore();
  const [piece, setPiece] = useState(0);
  const sel = SAMPLE.pieces[piece];
  const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  useEffect(() => {
    if (!progress.basicsSeen) update((p) => ({ ...p, basicsSeen: true }));
    // Solo al entrar.
  }, []);

  const lineDone = (id: string) => KANA_LINES.find((l) => l.id === id)!.lessons.every((k) => progress.completed[k.id]);
  const steps = [
    {
      done: LESSONS.some((l) => progress.completed[l.id]),
      title: 'Empieza la ruta con romaji',
      body: 'Desde el primer día dirás frases útiles. El romaji, debajo de cada palabra, te ayuda a leerlas mientras aprendes kana.',
    },
    {
      done: lineDone('hiragana'),
      title: 'Aprende hiragana: la línea あ',
      body: 'Unos minutos al día, a la vez que la ruta. Es lo primero que conviene saber leer.',
    },
    {
      done: lineDone('katakana'),
      title: 'Después, katakana: la línea ア',
      body: 'Con él leerás コーヒー, ホテル o tu propio nombre.',
    },
    {
      done: !progress.settings.romaji,
      title: 'Quita el romaji',
      body: 'Cuando leas el kana sin pensarlo mucho. Al principio cuesta, pero así se aprende a leer de verdad.',
      toggle: <Toggle label="Mostrar romaji" checked={progress.settings.romaji} onChange={(v) => setSetting('romaji', v)} />,
    },
    {
      done: progress.settings.kanji,
      title: 'Activa los kanji con furigana',
      body: 'Verás 学生 con su lectura がくせい encima: te acostumbras a ellos sin memorizarlos. Se escriben y se corrigen igual que en kana.',
      toggle: <Toggle label="Mostrar kanji" checked={progress.settings.kanji} onChange={(v) => update((p) => ({ ...p, settings: { ...p.settings, kanji: v, furigana: v ? true : p.settings.furigana } }))} />,
    },
  ];

  return (
    <div className="page guide basics">
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Primeros pasos</div>
          <h1>Cómo funciona el japonés</h1>
        </div>
      </header>

      <p className="basics-lead">
        Si nunca has visto japonés, es normal que tanto símbolo abrume. No necesitas saberlo todo para empezar: esta página te explica lo justo para
        orientarte, y puedes volver a ella cuando quieras.
      </p>

      <section className="card">
        <h3>Tres formas de escribir (y una ayuda)</h3>
        <p className="muted small">El japonés mezcla tres sistemas en la misma frase. Cada uno tiene su función:</p>
        <ScriptCards />
      </section>

      <section className="card">
        <h3>Una frase, tres sistemas</h3>
        <p className="muted small">Toca cada pieza para ver qué es.</p>
        <div className="sample">
          <div className="sample-line" lang="ja">
            {SAMPLE.pieces.map((p, i) => (
              <button key={i} type="button" className={`sample-piece script-${p.script} ${i === piece ? 'on' : ''}`} onClick={() => setPiece(i)}>
                {p.reading ? (
                  <ruby>
                    {p.text}
                    <rt>{p.reading}</rt>
                  </ruby>
                ) : (
                  p.text
                )}
                {progress.settings.romaji && <small className="sample-ro">{p.ro}</small>}
              </button>
            ))}
          </div>
        </div>
        <p className="sample-es">
          «{SAMPLE.es}»
          {audioOn && (
            <button type="button" className="speak-btn" aria-label="Escuchar la frase" onClick={() => void speakText(SAMPLE.kana)}>
              <SpeakerIcon />
            </button>
          )}
        </p>
        <div className={`sample-explain script-${sel.script}`}>
          <span lang="ja" className="sample-explain-jp">{sel.text}</span>
          <ScriptTag id={sel.script} />
          <p>{sel.es}</p>
        </div>
        <p className="muted small">
          Los caracteres pequeños encima de los kanji son su lectura en hiragana: se llaman <b>furigana</b>, y así se ayuda a leer a los niños… y a quien aprende.
        </p>
      </section>

      <section className="card">
        <h3>¿Qué uso en cada situación?</h3>
        <ul className="situations">
          {SITUATIONS.map((s) => (
            <li key={s.when}>
              <div className="situation-head">
                <strong>{s.when}</strong>
                <ScriptTag id={s.script} />
              </div>
              <div className="situation-examples">
                {s.examples.map((e) => (
                  <span key={e.jp}>
                    <span lang="ja">{e.jp}</span> <small className="muted">{e.es}</small>
                  </span>
                ))}
              </div>
              {s.note && <p className="muted small">{s.note}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h3>Cómo suena</h3>
        <ul className="sounds">
          {SOUNDS.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <p className="muted small">{s.body}</p>
              {s.jp && (
                <button type="button" className="sound-example" onClick={() => audioOn && void speakText(s.jp!)} disabled={!audioOn}>
                  <span lang="ja">{s.jp}</span> <small>{s.ro}{s.es && ` (${s.es})`}</small>
                  {audioOn && <SpeakerIcon />}
                </button>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h3>¿Educado o de confianza?</h3>
        <p className="muted small">En japonés cambia la forma de la frase según con quién hablas. Si dudas, usa la educada.</p>
        {REGISTER.map((r) => (
          <div key={r.who} className="example">
            <strong>{r.who}</strong>
            <p className="small">{r.use}</p>
            <div lang="ja" className="example-jp">{r.example.jp}</div>
            {progress.settings.romaji && <div className="example-ro">{r.example.ro}</div>}
            <div className="muted small">{r.example.es}</div>
          </div>
        ))}
        <ul className="basics-tips">
          {REGISTER_TIPS.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h3>Tu camino recomendado</h3>
        <ol className="plan">
          {steps.map((s) => (
            <li key={s.title} className={s.done ? 'done' : ''}>
              <span className="plan-dot" aria-hidden="true">{s.done ? '✓' : ''}</span>
              <div className="grow">
                <strong>{s.title}</strong>
                <p className="muted small">{s.body}</p>
                {s.toggle}
              </div>
            </li>
          ))}
        </ol>
        <button type="button" className="btn btn-ink btn-block" onClick={() => navigate('/', { replace: true })}>
          Ir a la ruta
        </button>
      </section>

      <section className="card">
        <h3>Los símbolos de la app</h3>
        <p className="muted small">La app usa algunos kanji como adorno. No hace falta aprenderlos, pero esto es lo que significan:</p>
        <dl className="symbols">
          {SYMBOLS.map((s) => (
            <div key={s.jp}>
              <dt lang="ja">{s.jp}</dt>
              <dd>
                <strong>{s.es}</strong> <small className="muted">{s.ro}</small>
                <small>{s.where}</small>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
