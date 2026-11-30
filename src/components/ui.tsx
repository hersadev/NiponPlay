import type { ReactNode } from 'react';
import { roText } from '../data/line';
import { speakLine } from '../services/speech';
import { useStore } from '../state/store';
import type { Line, Token } from '../types';

/** Línea japonesa con su romaji debajo de cada palabra (si está activado). */
export function JpLine({
  line,
  size = 'md',
  blank,
  blankValue,
  romaji,
}: {
  line: Line;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Índice de ficha que se oculta (ejercicio de huecos). */
  blank?: number;
  blankValue?: string | null;
  romaji?: boolean;
}) {
  const { progress } = useStore();
  const showRo = romaji ?? progress.settings.romaji;
  return (
    <span className={`jpline jpline-${size}`} lang="ja">
      {line.tokens.map((t, i) =>
        i === blank ? (
          <span key={i} className={`tok tok-blank ${blankValue ? 'filled' : ''}`}>
            <span className="jp">{blankValue ?? '　'}</span>
            {showRo && <span className="ro">{blankValue ? '' : '?'}</span>}
          </span>
        ) : (
          <TokenView key={i} t={t} showRo={showRo} />
        ),
      )}
    </span>
  );
}

function TokenView({ t, showRo }: { t: Token; showRo: boolean }) {
  if (t.punct)
    return (
      <span className="tok tok-punct">
        <span className="jp">{t.jp}</span>
        {showRo && <span className="ro">{' '}</span>}
      </span>
    );
  return (
    <span className="tok">
      <span className="jp">{t.jp}</span>
      {showRo && <span className="ro">{t.ro}</span>}
    </span>
  );
}

export const romajiOf = roText;

export function SpeakButton({ line, big, autoplay }: { line: Line; big?: boolean; autoplay?: boolean }) {
  const { progress } = useStore();
  if (!progress.settings.voice) return null;
  return (
    <span className={`speak ${big ? 'speak-big' : ''}`}>
      <button type="button" className="speak-btn" aria-label="Escuchar" onClick={() => speakLine(line)} data-autoplay={autoplay ? '1' : undefined}>
        <SpeakerIcon />
      </button>
      {big && (
        <button type="button" className="speak-btn speak-slow" aria-label="Escuchar despacio" onClick={() => speakLine(line, { slow: true })}>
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

export function Sheet({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()} role="dialog">
        {children}
      </div>
    </div>
  );
}
