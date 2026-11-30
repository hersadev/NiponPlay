/**
 * Corrección de respuestas libres (escritas con el teclado o dichas en voz alta).
 *
 * Se acepta cada palabra en cualquiera de sus formas: kana, katakana o hiragana,
 * con los kanji del curso (y sus números en cifras: 3時), o tal como suena según
 * el romaji (こんにちわ, わたしわ). Se ignoran espacios y puntuación.
 */
import { kanjiSurface } from '../data/kanji';
import { wordTokens } from '../data/line';
import type { Line, Token } from '../types';
import { expandLongVowels, toHiragana, toKana } from './romaji';

const STRIP = /[\s、。，．,.!?！？・「」『』…~〜'"]/g;

/** Forma común para comparar: kana en hiragana, vocales largas escritas y sin puntuación. */
export const normalizeJa = (s: string) => expandLongVowels(toHiragana(toKana(s.normalize('NFKC').toLowerCase()))).replace(STRIP, '');

const DIGITS: Record<string, number> = { 〇: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
const UNITS: Record<string, number> = { 十: 10, 百: 100, 千: 1000 };

/** Números en kanji → cifras, como los suele escribir el teclado: 十一時 → 11時. */
export function kanjiDigits(s: string): string {
  return s.replace(/[〇一二三四五六七八九十百千]+/g, (run) => {
    let total = 0;
    let current = 0;
    for (const c of run) {
      if (c in DIGITS) current = DIGITS[c];
      else {
        total += (current || 1) * UNITS[c];
        current = 0;
      }
    }
    return String(total + current);
  });
}

/** Formas válidas de una palabra, ya normalizadas. */
export function tokenForms(t: Token): string[] {
  const forms = new Set([normalizeJa(t.jp), normalizeJa(t.ro)]);
  const k = kanjiSurface(t);
  if (k) {
    forms.add(normalizeJa(k));
    forms.add(normalizeJa(kanjiDigits(k)));
  }
  forms.delete('');
  return [...forms];
}

/** ¿El texto dice exactamente la frase (palabra a palabra, en cualquiera de sus formas)? */
export function matchesLine(line: Line, input: string): boolean {
  const s = normalizeJa(input);
  if (!s) return false;
  const forms = wordTokens(line).map(tokenForms);
  const seen = new Set<string>();
  const can = (i: number, pos: number): boolean => {
    if (i === forms.length) return pos === s.length;
    const key = `${i}:${pos}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return forms[i].some((f) => s.startsWith(f, pos) && can(i + 1, pos + f.length));
  };
  return can(0, 0);
}

function distance(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  let prev = Array.from({ length: B.length + 1 }, (_, j) => j);
  for (let i = 1; i <= A.length; i++) {
    const cur = [i];
    for (let j = 1; j <= B.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[B.length];
}

/** Parecido (0–1) entre lo reconocido y la frase, en kana y con kanji. */
export function similarity(line: Line, input: string): number {
  const s = normalizeJa(input);
  if (!s) return 0;
  const words = wordTokens(line);
  const targets = [words.map((t) => t.jp).join(''), words.map((t) => kanjiSurface(t) ?? t.jp).join('')].map(normalizeJa);
  return Math.max(...targets.map((t) => 1 - distance(s, t) / Math.max(s.length, t.length)));
}

/** Parecido mínimo para dar por buena una frase dicha en voz alta (el reconocimiento no es perfecto). */
export const SPEECH_THRESHOLD = 0.88;

/** ¿Alguna de las transcripciones del reconocimiento de voz dice la frase? */
export const spokenMatches = (line: Line, transcripts: string[]) =>
  transcripts.some((t) => matchesLine(line, t) || similarity(line, t) >= SPEECH_THRESHOLD);
