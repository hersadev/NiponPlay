import { KANA_LESSONS, KANA_LINE_OF, kanaBefore, kanaWordsUpTo, type KanaLesson, type KanaWord } from '../data/kana';
import { kanaStatId } from './reviewItems';
import type { Exercise, KanaChar, Line } from '../types';
import type { PhraseStat } from './progress';
import { sample, shuffle, weightedSample, type Rng } from './random';

export interface KanaBuildOptions {
  /** Hay voz japonesa: se añaden ejercicios de escucha. */
  audio: boolean;
  stats?: Record<string, PhraseStat>;
  rng?: Rng;
}

export { kanaStatId };
const charLine = (c: KanaChar): Line => ({ tokens: [{ jp: c.jp, ro: c.ro }], es: '' });
const wordLine = (w: KanaWord): Line => ({ tokens: [{ jp: w.jp, ro: w.ro }], es: w.es });

/** Caracteres para opciones incorrectas: distintos y que no se lean igual que la respuesta (じ/ぢ). */
function others(target: KanaChar, pools: KanaChar[][], n: number, rng: Rng): KanaChar[] {
  const out: KanaChar[] = [];
  const ro = new Set([target.ro]);
  for (const pool of pools)
    for (const c of shuffle(pool, rng)) {
      if (out.length >= n) return out;
      if (ro.has(c.ro)) continue;
      ro.add(c.ro);
      out.push(c);
    }
  return out;
}

function read(c: KanaChar, pools: KanaChar[][], rng: Rng): Exercise {
  const options = shuffle([c.ro, ...others(c, pools, 3, rng).map((o) => o.ro)], rng);
  return { type: 'kana', mode: 'read', line: charLine(c), options, answer: c.ro, phraseId: kanaStatId(c.jp) };
}

function find(c: KanaChar, pools: KanaChar[][], rng: Rng, mode: 'find' | 'listen' = 'find'): Exercise {
  const options = shuffle([c.jp, ...others(c, pools, 3, rng).map((o) => o.jp)], rng);
  return { type: 'kana', mode, line: charLine(c), options, answer: c.jp, phraseId: kanaStatId(c.jp) };
}

function word(w: KanaWord, pool: KanaWord[], rng: Rng): Exercise {
  const wrong = sample(
    pool.filter((o) => o.ro !== w.ro),
    2,
    rng,
  ).map((o) => o.ro);
  return { type: 'kana', mode: 'word', line: wordLine(w), options: shuffle([w.ro, ...wrong], rng), answer: w.ro, phraseId: kanaStatId(w.jp) };
}

function pairs(chars: KanaChar[], rng: Rng): Exercise | null {
  const unique: KanaChar[] = [];
  for (const c of shuffle(chars, rng)) if (!unique.some((u) => u.ro === c.ro)) unique.push(c);
  if (unique.length < 3) return null;
  return { type: 'match', kana: true, pairs: unique.slice(0, 5).map((c) => ({ jp: charLine(c), es: c.ro, phraseId: kanaStatId(c.jp) })) };
}

/**
 * Lección de kana: presenta los caracteres en tandas de cinco (cada una seguida de
 * su lectura), practica en orden variado (buscar, escuchar, leer palabras), repasa
 * caracteres de lecciones anteriores y termina uniendo parejas.
 */
export function buildKanaLesson(lesson: KanaLesson, opts: KanaBuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const fresh = lesson.chars;
  const before = kanaBefore(lesson.id);
  const script = KANA_LINE_OF[lesson.id].lessons.flatMap((l) => l.chars);
  const pools = [fresh, before, script];
  const big = fresh.length > 10;

  const intro: Exercise[] = [];
  for (let i = 0; i < fresh.length; i += 5) {
    const group = fresh.slice(i, i + 5);
    intro.push({ type: 'kanaIntro', chars: group, note: i === 0 ? lesson.note : undefined });
    for (const c of big ? sample(group, 3, rng) : group) intro.push(read(c, pools, rng));
  }

  const practice: Exercise[] = [];
  for (const c of sample(fresh, big ? 4 : 5, rng)) practice.push(find(c, pools, rng));
  if (opts.audio) for (const c of sample(fresh, 2, rng)) practice.push(find(c, pools, rng, 'listen'));
  const allWords = kanaWordsUpTo(lesson.id);
  for (const w of sample(lesson.words, 3, rng)) practice.push(word(w, allWords, rng));
  // Repaso: los caracteres anteriores que más se han fallado.
  const stats = opts.stats ?? {};
  const weight = (c: KanaChar) => {
    const s = stats[kanaStatId(c.jp)] ?? { seen: 0, wrong: 0 };
    return 1 + (3 * (s.wrong + 1)) / (s.seen + 2);
  };
  for (const c of weightedSample(before, weight, 2, rng)) practice.push(rng() < 0.5 ? read(c, pools, rng) : find(c, pools, rng));

  const match = pairs(fresh.length >= 3 ? fresh : [...fresh, ...before], rng);
  return [...intro, ...shuffle(practice, rng), ...(match ? [match] : [])];
}

/**
 * Un ejercicio de repaso para un kana o una palabra en kana (id `kana:…`), o null si
 * el id no es de ninguna línea de kana.
 */
export function kanaReviewExercise(id: string, rng: Rng = Math.random): Exercise | null {
  const jp = id.slice('kana:'.length);
  const charLesson = KANA_LESSONS.find((l) => l.chars.some((c) => c.jp === jp));
  if (charLesson) {
    const c = charLesson.chars.find((x) => x.jp === jp)!;
    const pools = [KANA_LINE_OF[charLesson.id].lessons.flatMap((l) => l.chars)];
    return rng() < 0.5 ? read(c, pools, rng) : find(c, pools, rng);
  }
  const wordLesson = KANA_LESSONS.find((l) => l.words.some((w) => w.jp === jp));
  if (!wordLesson) return null;
  return word(wordLesson.words.find((w) => w.jp === jp)!, KANA_LINE_OF[wordLesson.id].lessons.flatMap((l) => l.words), rng);
}
