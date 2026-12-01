import { exampleFor, kanjiBefore, kanjiWordsUpTo, KANJI_LESSONS, KANJI_LINE_OF, similarKanji, type KanjiLesson, type KanjiWord } from '../data/kanjiLine';
import { kanjiStatId } from './reviewItems';
import type { Exercise, KanjiInfo } from '../types';
import type { PhraseStat } from './progress';
import { sample, shuffle, weightedSample, type Rng } from './random';

export interface KanjiBuildOptions {
  stats?: Record<string, PhraseStat>;
  rng?: Rng;
}

type Kanji = KanjiLesson['chars'][number];

export { kanjiStatId };

/** Kanji para opciones incorrectas: distintos, con otro significado y que no se parezcan en él. */
function others(target: Kanji, pools: Kanji[][], n: number, rng: Rng): Kanji[] {
  const out: Kanji[] = [];
  const seen = new Set([target.jp, target.es]);
  for (const pool of pools)
    for (const c of shuffle(pool, rng)) {
      if (out.length >= n) return out;
      if (seen.has(c.jp) || seen.has(c.es) || similarKanji(c.jp, target.jp)) continue;
      seen.add(c.jp);
      seen.add(c.es);
      out.push(c);
    }
  return out;
}

function meaning(c: Kanji, pools: Kanji[][], rng: Rng): Exercise {
  const options = shuffle([c.es, ...others(c, pools, 3, rng).map((o) => o.es)], rng);
  return { type: 'kanji', mode: 'meaning', prompt: c.jp, options, answer: c.es, solution: `${c.jp} significa «${c.es}»`, phraseId: kanjiStatId(c.jp) };
}

function find(c: Kanji, pools: Kanji[][], rng: Rng): Exercise {
  const options = shuffle([c.jp, ...others(c, pools, 3, rng).map((o) => o.jp)], rng);
  return { type: 'kanji', mode: 'find', prompt: c.es, options, answer: c.jp, solution: `«${c.es}» es ${c.jp}`, phraseId: kanjiStatId(c.jp) };
}

function reading(w: KanjiWord, pool: KanjiWord[], rng: Rng): Exercise {
  const wrong: KanjiWord[] = [];
  for (const o of shuffle(pool, rng)) {
    if (wrong.length >= 2) break;
    if (o.kana !== w.kana && !wrong.some((x) => x.kana === o.kana)) wrong.push(o);
  }
  const opts = shuffle([w, ...wrong], rng);
  return {
    type: 'kanji',
    mode: 'reading',
    prompt: w.jp,
    hint: w.es,
    options: opts.map((o) => o.kana),
    optionsRo: opts.map((o) => o.ro),
    answer: w.kana,
    solution: `${w.jp} se lee ${w.kana} (${w.ro})`,
    phraseId: kanjiStatId(w.jp),
  };
}

function pairs(chars: Kanji[], rng: Rng): Exercise | null {
  const unique: Kanji[] = [];
  for (const c of shuffle(chars, rng)) if (!unique.some((u) => u.es === c.es)) unique.push(c);
  if (unique.length < 3) return null;
  return {
    type: 'match',
    kana: true,
    pairs: unique.slice(0, 5).map((c) => ({ jp: { tokens: [{ jp: c.jp, ro: '' }], es: '' }, es: c.es, phraseId: kanjiStatId(c.jp) })),
  };
}

const withExample = (c: Kanji): KanjiInfo => {
  const w = exampleFor(c.jp);
  return w ? { ...c, example: { jp: w.jp, kana: w.kana, ro: w.ro, es: w.es } } : c;
};

/**
 * Estación de kanji: presenta los kanji en tandas de cuatro (cada una seguida de su
 * significado), practica en orden variado (buscar el kanji, leer palabras), repasa
 * kanji de estaciones anteriores y termina uniendo parejas.
 */
export function buildKanjiLesson(lesson: KanjiLesson, opts: KanjiBuildOptions = {}): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const fresh = lesson.chars;
  const before = kanjiBefore(lesson.id);
  const pools = [fresh, before, KANJI_LINE_OF[lesson.id].lessons.flatMap((l) => l.chars)];
  const big = fresh.length > 8;

  const intro: Exercise[] = [];
  for (let i = 0; i < fresh.length; i += 4) {
    const group = fresh.slice(i, i + 4);
    intro.push({ type: 'kanjiIntro', chars: group.map(withExample), note: i === 0 ? lesson.note : undefined });
    for (const c of big ? sample(group, 3, rng) : group) intro.push(meaning(c, pools, rng));
  }

  const practice: Exercise[] = [];
  for (const c of sample(fresh, big ? 4 : 5, rng)) practice.push(find(c, pools, rng));
  const allWords = kanjiWordsUpTo(lesson.id);
  for (const w of sample(lesson.words, 3, rng)) practice.push(reading(w, allWords, rng));
  // Repaso: los kanji anteriores que más se han fallado.
  const stats = opts.stats ?? {};
  const weight = (c: Kanji) => {
    const s = stats[kanjiStatId(c.jp)] ?? { seen: 0, wrong: 0 };
    return 1 + (3 * (s.wrong + 1)) / (s.seen + 2);
  };
  for (const c of weightedSample(before, weight, 2, rng)) practice.push(rng() < 0.5 ? meaning(c, pools, rng) : find(c, pools, rng));

  const match = pairs(fresh, rng);
  return [...intro, ...shuffle(practice, rng), ...(match ? [match] : [])];
}

/**
 * Un ejercicio de repaso para un kanji o una palabra con kanji (id `kanji:…`), o null
 * si el id no es de ninguna línea de kanji.
 */
export function kanjiReviewExercise(id: string, rng: Rng = Math.random): Exercise | null {
  const jp = id.slice('kanji:'.length);
  const charLesson = KANJI_LESSONS.find((l) => l.chars.some((c) => c.jp === jp));
  if (charLesson) {
    const c = charLesson.chars.find((x) => x.jp === jp)!;
    const pools = [KANJI_LINE_OF[charLesson.id].lessons.flatMap((l) => l.chars)];
    return rng() < 0.5 ? meaning(c, pools, rng) : find(c, pools, rng);
  }
  const wordLesson = KANJI_LESSONS.find((l) => l.words.some((w) => w.jp === jp));
  if (!wordLesson) return null;
  return reading(wordLesson.words.find((w) => w.jp === jp)!, KANJI_LINE_OF[wordLesson.id].lessons.flatMap((l) => l.words), rng);
}
