import type { Line } from '../types';

/** Sistema de escritura de un carácter japonés. */
export type Script = 'hiragana' | 'katakana' | 'kanji' | 'other';

/** ー alarga la vocal anterior: es de katakana, pero también aparece en hiragana. */
const LONG = 'ー';

export function scriptOf(ch: string): Script {
  const c = ch.codePointAt(0) ?? 0;
  if (ch === '・') return 'other'; // punto medio: puntuación, aunque esté en el bloque del katakana
  if (c >= 0x3041 && c <= 0x309f) return 'hiragana';
  if ((c >= 0x30a0 && c <= 0x30ff) || (c >= 0x31f0 && c <= 0x31ff)) return 'katakana';
  if ((c >= 0x4e00 && c <= 0x9fff) || (c >= 0x3400 && c <= 0x4dbf) || ch === '々') return 'kanji';
  return 'other';
}

/** Trozos seguidos del mismo sistema: 私はコーヒー → 私 · は · コーヒー. */
export function scriptRuns(text: string): { text: string; script: Script }[] {
  const runs: { text: string; script: Script }[] = [];
  for (const ch of text) {
    const prev = runs[runs.length - 1];
    const s = ch === LONG && prev ? prev.script : scriptOf(ch);
    if (prev && prev.script === s) prev.text += ch;
    else runs.push({ text: ch, script: s });
  }
  return runs;
}

/** Palabras de la línea escritas en katakana (sin repetir). */
export function katakanaWords(line: Line): string[] {
  const out: string[] = [];
  for (const t of line.tokens) {
    if (t.punct || out.includes(t.jp)) continue;
    if ([...t.jp].some((ch) => ch !== LONG && scriptOf(ch) === 'katakana')) out.push(t.jp);
  }
  return out;
}
