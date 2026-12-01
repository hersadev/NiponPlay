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

/** Blanco si se lee bien sobre el fondo; si no, texto oscuro. */
export const textOn = (background: string) => (contrastRatio(LIGHT_TEXT, background) >= MIN_CONTRAST ? LIGHT_TEXT : DARK_TEXT);

/**
 * Variables CSS de una línea: su color (--unit) y el del texto encima (--on-unit).
 * Si el color no es un hex (p. ej. `var(--shu)`), el texto se queda con el del tema.
 */
export function unitVars(color: string): CSSProperties {
  const vars: Record<string, string> = HEX.test(color) ? { '--unit': color, '--on-unit': textOn(color) } : { '--unit': color };
  return vars as CSSProperties;
}
