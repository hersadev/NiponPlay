/** Vocabulario aprendido: frases y palabras sueltas, con búsqueda. */
import { PHRASES } from '../data';
import { kanjiOf } from '../data/kanji';
import { jpText, roText, wordTokens } from '../data/line';
import { GLOSSARY } from '../data/glossary';
import { FULL_STORIES } from '../data/stories/all';
import type { Line, Token } from '../types';
import { normalizeJa } from './answer';
import { isContentWord } from './lessonBuilder';

export interface VocabWord {
  jp: string;
  ro: string;
  /** Significado: frase de una sola palabra, glosario de las historias o el de las lecciones. */
  es?: string;
  /** Frases aprendidas en las que aparece. */
  phrases: string[];
}

/** Significados de las palabras sacados de las fichas de las historias (`kana|romaji|significado`). */
let glossary: Map<string, string> | null = null;
function gloss(): Map<string, string> {
  if (glossary) return glossary;
  const map = new Map<string, string>();
  const walk = (x: unknown) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (Array.isArray(o.tokens))
      for (const t of o.tokens as Token[]) if (t.es && !t.es.startsWith('(') && !map.has(t.jp)) map.set(t.jp, t.es);
    Object.values(o).forEach(walk);
  };
  walk(FULL_STORIES);
  return (glossary = map);
}

/** Palabras con contenido de las frases aprendidas, en el orden en que aparecen. */
export function learnedWords(phraseIds: string[]): VocabWord[] {
  const words = new Map<string, VocabWord>();
  for (const id of phraseIds) {
    const p = PHRASES[id];
    const toks = wordTokens(p);
    for (const t of toks) {
      if (!isContentWord(t)) continue;
      const w = words.get(t.jp) ?? { jp: t.jp, ro: t.ro, phrases: [] };
      if (!w.phrases.includes(id)) w.phrases.push(id);
      // Una frase de una sola palabra es su mejor traducción.
      if (toks.length === 1) w.es = p.es;
      words.set(t.jp, w);
    }
  }
  for (const w of words.values()) w.es ??= gloss().get(w.jp) ?? GLOSSARY[w.jp];
  return [...words.values()];
}

/** Una palabra suelta como línea, para poder oírla. */
export const wordLine = (w: VocabWord): Line => ({ tokens: [{ jp: w.jp, ro: w.ro }], es: w.es ?? '' });

/** Minúsculas y sin tildes, para buscar en español o en romaji. */
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
const compact = (s: string) => fold(s).replace(/[^a-z0-9ñ]/g, '');

/**
 * ¿Coincide la búsqueda con el texto? Se busca en el significado en español, en el
 * romaji (sin espacios: «onegai shimasu» encuentra «onegaishimasu») y, si se escribe
 * en kana o kanji, en japonés (sin distinguir hiragana y katakana).
 */
export function matchesQuery(query: string, line: { jp: string; ro: string; es?: string }): boolean {
  const q = fold(query.trim());
  if (!q) return true;
  if (line.es && fold(line.es).includes(q)) return true;
  const qc = compact(q);
  if (qc && compact(line.ro).includes(qc)) return true;
  if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(query)) return false;
  const qj = normalizeJa(query);
  return !!qj && normalizeJa(line.jp).includes(qj);
}

/** Texto en que se busca una frase: kana y, detrás, su forma con kanji. */
export const phraseSearchText = (id: string) => {
  const p = PHRASES[id];
  return { jp: `${jpText(p)}・${p.tokens.map((t) => kanjiOf(t) ?? t.jp).join('')}`, ro: roText(p), es: p.es };
};

export const wordSearchText = (w: VocabWord) => ({ jp: `${w.jp}・${kanjiOf(w) ?? ''}`, ro: w.ro, es: w.es });
