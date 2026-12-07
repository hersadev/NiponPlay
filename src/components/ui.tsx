import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { kanjiOf, rubyParts } from '../data/kanji';
import { roText } from '../data/line';
import { speakLine } from '../services/speech';
import { useStore } from '../state/store';
import type { Line, Token, Voice } from '../types';

/** Línea japonesa con su romaji debajo de cada palabra (si está activado). */
export function JpLine({
  line,
  size = 'md',
  blank,
  blankValue,
  romaji,
  kanji = true,
}: {
  line: Line;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Índice de ficha que se oculta (ejercicio de huecos). */
  blank?: number;
  blankValue?: string | null;
  romaji?: boolean;
  /** false: siempre en kana, aunque esté activado «Mostrar kanji» (ejercicios de kana). */
  kanji?: boolean;
}) {
  const { progress } = useStore();
  const showRo = romaji ?? progress.settings.romaji;
  return (
    <span className={`jpline jpline-${size}`} lang="ja">
      {groupPunct(line.tokens, blank).map(({ t, i, tail }) =>
        i === blank ? (
          <span key={i} className={`tok tok-blank ${blankValue ? 'filled' : ''}`}>
            <span className="jp">{blankValue ?? '\u3000'}</span>
            {showRo && <span className="ro">{blankValue ? '' : '?'}</span>}
          </span>
        ) : (
          <TokenView key={i} t={t} tail={tail} showRo={showRo} kanji={kanji} />
        ),
      )}
    </span>
  );
}

/**
 * Pega la puntuación (、。！？) a la palabra anterior para que nunca quede sola
 * al principio de una línea. `blank` es la ficha oculta, que no se toca.
 */
export function groupPunct(tokens: Token[], blank?: number) {
  const groups: { t: Token; i: number; tail: string }[] = [];
  tokens.forEach((t, i) => {
    const prev = groups[groups.length - 1];
    if (t.punct && prev && prev.i !== blank && !prev.t.punct) prev.tail += t.jp;
    else groups.push({ t, i, tail: '' });
  });
  return groups;
}

/**
 * Una palabra en japonés: en kana o, con el ajuste «Mostrar kanji», con kanji
 * y su lectura encima (furigana). `tail` es la puntuación pegada detrás.
 */
export function JpWord({ t, tail, kanji = true }: { t: Pick<Token, 'jp' | 'es'>; tail?: string; kanji?: boolean }) {
  const { progress } = useStore();
  const k = kanji && progress.settings.kanji ? kanjiOf(t) : null;
  if (!k) return <>{t.jp}{tail}</>;
  return (
    <>
      {rubyParts(k).map((p, i) =>
        p.ruby && progress.settings.furigana ? (
          <ruby key={i}>
            {p.text}
            <rt>{p.ruby}</rt>
          </ruby>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
      {tail}
    </>
  );
}

function TokenView({ t, tail, showRo, kanji }: { t: Token; tail: string; showRo: boolean; kanji: boolean }) {
  return (
    <span className={`tok ${t.punct ? 'tok-punct' : ''}`}>
      <span className="jp">
        <JpWord t={t} tail={tail} kanji={kanji} />
      </span>
      {showRo && <span className="ro">{t.punct ? '\u00a0' : t.ro}</span>}
    </span>
  );
}

export const romajiOf = roText;

/** Botones para escuchar (y volver a escuchar) una línea, a velocidad normal y despacio. */
export function SpeakButton({
  line,
  big,
  small,
  voice = 'f',
  withSlow = true,
}: {
  line: Line;
  big?: boolean;
  small?: boolean;
  voice?: Voice;
  withSlow?: boolean;
}) {
  const { audioOn } = useStore();
  if (!audioOn) return null;
  return (
    <span className={`speak ${big ? 'speak-big' : ''} ${small ? 'speak-small' : ''}`} onClick={(e) => e.stopPropagation()}>
      <button type="button" className="speak-btn" aria-label="Escuchar otra vez" title="Escuchar otra vez" onClick={() => void speakLine(line, { voice })}>
        <SpeakerIcon />
      </button>
      {withSlow && (
        <button type="button" className="speak-btn speak-slow" aria-label="Escuchar despacio" title="Escuchar despacio" onClick={() => void speakLine(line, { voice, slow: true })}>
          🐢
        </button>
      )}
    </span>
  );
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
      <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06A9 9 0 0 0 14 3.23z" />
    </svg>
  );
}

export function ProgressBar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar">
      <div className="bar-fill" style={{ width: `${Math.round(Math.min(1, Math.max(0, value)) * 100)}%`, background: color }} />
    </div>
  );
}

export function Ring({ value, size = 40, stroke = 5, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.min(1, Math.max(0, value));
  return (
    <span className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={v >= 1 ? 'var(--gold)' : 'var(--green)'}
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <span className="ring-label">{children}</span>
    </span>
  );
}

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

/**
 * Hoja inferior. Se monta en <body> para que ningún contenedor (p. ej. la cabecera con desenfoque) la recorte.
 * Es un diálogo modal: al abrirse recibe el foco (la hoja, no un botón, para que Enter no confirme nada
 * sin querer), Tab no sale de ella, Esc la cierra y al cerrarse el foco vuelve a donde estaba.
 */
export function Sheet({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const sheet = ref.current!;
    const before = document.activeElement as HTMLElement | null;
    // El título es el primer encabezado de la hoja.
    const title = sheet.querySelector('h1, h2, h3');
    if (title) {
      title.id ||= titleId;
      sheet.setAttribute('aria-labelledby', title.id);
    }
    sheet.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      // Con dos hojas abiertas, solo responde la de encima.
      const sheets = document.querySelectorAll('.sheet');
      if (sheets[sheets.length - 1] !== sheet) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [...sheet.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) {
        e.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === sheet || !sheet.contains(at))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (at === last || !sheet.contains(at))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (before?.isConnected) before.focus({ preventScroll: true });
    };
  }, [titleId]);

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <div ref={ref} className="sheet" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" tabIndex={-1}>
        {children}
      </div>
    </div>,
    document.body,
  );
}

/** Sello rojo al estilo hanko con uno o dos kanji. */
export function Hanko({ text, size = 64, tone = 'shu', animate }: { text: string; size?: number; tone?: 'shu' | 'ai' | 'muted'; animate?: boolean }) {
  return (
    <span className={`hanko hanko-${tone} ${animate ? 'hanko-in' : ''}`} style={{ width: size, height: size, fontSize: size / (text.length > 1 ? 2.6 : 1.8) }} lang="ja">
      {text}
    </span>
  );
}

/** Racha: el kanji 連 (consecutivo) y el número de días. */
export function StreakBadge({ days, active }: { days: number; active: boolean }) {
  return (
    <span className={`streak-badge ${active ? 'on' : ''}`} title="Días seguidos">
      <span className="streak-kanji" lang="ja">連</span>
      <b>{days}</b>
    </span>
  );
}

/** Amuleto omamori: protege la racha un día sin practicar. */
export function OmamoriIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 20 28" width={size * 0.72} height={size} aria-hidden="true" className="omamori">
      <path d="M10 1.5c-1.6 0-2.6 1-2.6 2.3 0 .8.4 1.4 1 1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 1.5c1.6 0 2.6 1 2.6 2.3 0 .8-.4 1.4-1 1.8" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M4 9.5 10 6l6 3.5V25a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 4 25z" fill="var(--ai)" />
      <rect x="7" y="12" width="6" height="10" rx="1" fill="none" stroke="#f5e6c4" strokeWidth="1" />
    </svg>
  );
}

/** Barra de progreso por tramos: un tramo por ejercicio. */
export function Segments({ total, done, partial = 0 }: { total: number; done: number; partial?: number }) {
  return (
    <div className="segments" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="segment">
          <span className="segment-fill" style={{ width: i < done ? '100%' : i === done ? `${Math.round(partial * 100)}%` : '0%' }} />
        </span>
      ))}
    </div>
  );
}

/** Interruptor de ajuste con su explicación. */
export function Toggle({ label, detail, checked, onChange }: { label: string; detail?: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="setting">
      <span>
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <input type="checkbox" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

/** Mientras llega un trozo de la app que se carga aparte. Solo se ve si tarda (ver .loading). */
export function Loading() {
  return (
    <div className="loading" role="status">
      <span className="loading-mark" lang="ja" aria-hidden="true">
        …
      </span>
      <span className="sr-only">Cargando</span>
    </div>
  );
}

/** No se pudo descargar un trozo de la app (sin conexión antes de tenerlo en caché). */
export function LoadError({ onExit }: { onExit: () => void }) {
  return (
    <div className="complete">
      <div className="complete-body">
        <span className="page-kanji big" lang="ja">
          圏外
        </span>
        <h1>No se ha podido cargar</h1>
        <p className="muted">Parece que no hay conexión. Vuelve a intentarlo cuando la tengas.</p>
      </div>
      <footer className="complete-foot">
        <button type="button" className="btn btn-ink btn-block" onClick={onExit}>
          Volver
        </button>
      </footer>
    </div>
  );
}
