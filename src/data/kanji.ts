import type { Token } from '../types';

/**
 * Escritura con kanji de las palabras del curso (ajuste «Mostrar kanji»), por kana: la tabla
 * está en kanjiDict.ts y se carga aparte (loadKanjiDict). Mientras no llega, todo sale en kana.
 */
export const KANJI: Record<string, string> = {};

let loading: Promise<void> | null = null;
/** Carga la tabla de escritura con kanji. Llamarla varias veces no repite nada. */
export function loadKanjiDict(): Promise<void> {
  loading ??= import('./kanjiDict').then(
    ({ default: table }) => void Object.assign(KANJI, table),
    (e) => {
      loading = null; // sin conexión: se reintenta la próxima vez
      throw e;
    },
  );
  return loading;
}

/** Trozo de una palabra: texto y, si es kanji, su lectura. */
export interface RubyPart {
  text: string;
  ruby?: string;
}

/** Separa la notación 食{た}べます en trozos con su lectura. */
export function rubyParts(src: string): RubyPart[] {
  const out: RubyPart[] = [];
  const re = /([^{}]+?)\{([^}]+)\}/g;
  let last = 0;
  for (let m = re.exec(src); m; m = re.exec(src)) {
    // El trozo con lectura son solo los kanji del final; lo anterior va en kana.
    const k = /[㐀-鿿々]+$/.exec(m[1]);
    const base = k ? k[0] : m[1];
    const before = m[1].slice(0, m[1].length - base.length);
    if (m.index > last) out.push({ text: src.slice(last, m.index) });
    if (before) out.push({ text: before });
    out.push({ text: base, ruby: m[2] });
    last = re.lastIndex;
  }
  if (last < src.length) out.push({ text: src.slice(last) });
  return out;
}

/** Notación con kanji de una ficha, o null si se escribe en kana. */
export function kanjiOf(t: Pick<Token, 'jp' | 'es'>): string | null {
  const special = t.es !== undefined ? KANJI[`${t.jp}#${t.es}`] : undefined;
  const v = special ?? KANJI[t.jp];
  return v ? v : null;
}

/** Cómo se escribe la ficha con kanji, sin lecturas (学生, 食べます). */
export function kanjiSurface(t: Pick<Token, 'jp' | 'es'>): string | null {
  const k = kanjiOf(t);
  return k ? rubyParts(k).map((p) => p.text).join('') : null;
}

/** La lectura completa en kana de una notación con kanji (para comprobarla). */
export const readingOf = (src: string) => rubyParts(src).map((p) => p.ruby ?? p.text).join('');
