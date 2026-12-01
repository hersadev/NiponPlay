/**
 * Qué entra en el repaso espaciado. No solo las frases de la ruta: también los kana y
 * los kanji de las estaciones completadas (caracteres y palabras) y el vocabulario de
 * las curiosidades practicadas. Todo lo que se puede fallar vuelve cuando toca.
 */
import { learnedPhrases } from '../data';
import { CURIOSITIES } from '../data/curiosities';
import { KANA_LESSONS } from '../data/kana';
import { KANJI_LESSONS } from '../data/kanjiLine';

export const kanaStatId = (jp: string) => `kana:${jp}`;
export const kanjiStatId = (jp: string) => `kanji:${jp}`;
/** Id de la palabra n (desde 0) de una curiosidad. */
export const curiosityStatId = (curiosityId: string, n: number) => `${curiosityId}-${n + 1}`;

/** Ids de todo lo aprendido que puede repasarse, sin repetir: frases primero. */
export function reviewIds(completed: Record<string, unknown>): string[] {
  const ids = new Set(learnedPhrases(completed));
  for (const l of KANA_LESSONS) {
    if (!completed[l.id]) continue;
    for (const c of l.chars) ids.add(kanaStatId(c.jp));
    for (const w of l.words) ids.add(kanaStatId(w.jp));
  }
  for (const l of KANJI_LESSONS) {
    if (!completed[l.id]) continue;
    for (const c of l.chars) ids.add(kanjiStatId(c.jp));
    for (const w of l.words) ids.add(kanjiStatId(w.jp));
  }
  for (const c of CURIOSITIES) if (completed[c.id]) c.words.forEach((_, n) => ids.add(curiosityStatId(c.id, n)));
  return [...ids];
}
