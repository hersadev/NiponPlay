import type { CSSProperties } from 'react';

/**
 * Contraste de color (WCAG 2): elige el texto que se lee sobre el color de cada línea.
 * Los colores claros (amarillo, lima, naranja…) no admiten texto blanco.
 */

/** Contraste mínimo para texto normal (WCAG AA). */
export const MIN_CONTRAST = 4.5;

/** Texto oscuro sobre colores claros: la tinta del tema claro, igual en los dos temas porque el fondo no cambia. */
export const DARK_TEXT = '#1d2125';
export const LIGHT_TEXT = '#ffffff';

const HEX = /^#([0-9a-f]{6})$/i;

function luminance(hex: string): number {
  const m = HEX.exec(hex);
  if (!m) throw new Error(`Color no válido: ${hex}`);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const v = parseInt(m[1].slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Fondos sobre los que va texto con el color de una línea: --paper y --card de cada tema
 * en styles.css (npm run verify comprueba que coinciden).
 */
export const BACKGROUNDS = {
  light: ['#f5f0e6', '#fffcf5'],
  dark: ['#131416', '#1c1e21'],
} as const;
export type Theme = keyof typeof BACKGROUNDS;

const hex2 = (n: number) => Math.round(n).toString(16).padStart(2, '0');

/** Mezcla dos colores: t = 0 es `a`, t = 1 es `b`. */
function mix(a: string, b: string, t: number): string {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i, 3 + i), 16);
  return '#' + [0, 2, 4].map((i) => hex2(ch(a, i) + (ch(b, i) - ch(a, i)) * t)).join('');
}

/**
 * El color de una línea para usarlo como texto: oscurecido en el tema claro o aclarado
 * en el oscuro, lo justo para leerse sobre el papel y las tarjetas de ese tema.
 */
export function inkFor(color: string, theme: Theme): string {
  const toward = theme === 'light' ? '#000000' : '#ffffff';
  for (let step = 0; step <= 50; step++) {
    const c = mix(color, toward, step / 50);
    if (BACKGROUNDS[theme].every((bg) => contrastRatio(c, bg) >= MIN_CONTRAST)) return c;
  }
  return toward;
}

/** Blanco si se lee bien sobre el fondo; si no, texto oscuro. */
export const textOn = (background: string) => (contrastRatio(LIGHT_TEXT, background) >= MIN_CONTRAST ? LIGHT_TEXT : DARK_TEXT);

/**
 * Variables CSS de una línea: su color (--unit), el del texto encima (--on-unit) y el
 * color para escribir con él en cada tema (--unit-ink-light/dark, que styles.css
 * convierte en --unit-text según el tema activo).
 * Si el color no es un hex (p. ej. `var(--shu)`), todo se queda con lo del tema.
 */
export function unitVars(color: string): CSSProperties {
  const vars: Record<string, string> = HEX.test(color)
    ? { '--unit': color, '--on-unit': textOn(color), '--unit-ink-light': inkFor(color, 'light'), '--unit-ink-dark': inkFor(color, 'dark') }
    : { '--unit': color };
  return vars as CSSProperties;
}

/** Texto con el color de una línea, legible en el tema activo (para estilos en línea). */
export const unitTextStyle = (color: string): CSSProperties => ({ ...unitVars(color), color: 'var(--unit-text)' });
