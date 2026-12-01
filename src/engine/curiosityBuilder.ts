import { CURIOSITIES, type Curiosity } from '../data/curiosities';
import { curiosityStatId } from './reviewItems';
import type { Exercise, Phrase } from '../types';
import { sample, shuffle, type Rng } from './random';

export interface CuriosityBuildOptions {
  /** Hay voz japonesa: se añaden ejercicios de escucha. */
  audio: boolean;
  rng?: Rng;
}

/** Las palabras de una curiosidad como frases de una sola ficha (con id para el repaso). */
export const curiosityPhrases = (c: Curiosity): Phrase[] =>
  c.words.map((w, i) => ({ id: curiosityStatId(c.id, i), tokens: [{ jp: w.jp, ro: w.ro }], es: w.es }));

/** Palabras para opciones incorrectas: primero las de la misma curiosidad, luego el resto. */
function others(target: Phrase, own: Phrase[], n: number, rng: Rng): Phrase[] {
  const rest = shuffle(CURIOSITIES.filter((c) => !own.some((p) => p.id.startsWith(`${c.id}-`))).flatMap(curiosityPhrases), rng);
  const out: Phrase[] = [];
  for (const p of [...shuffle(own, rng), ...rest]) {
    if (out.length >= n) break;
    const jp = p.tokens[0].jp;
    if (p.id === target.id || p.es === target.es || jp === target.tokens[0].jp || out.some((o) => o.es === p.es || o.tokens[0].jp === jp)) continue;
    out.push(p);
  }
  return out;
}

/**
 * Práctica de una curiosidad: presenta cada palabra con una comprobación rápida, la
 * practica en orden variado (elegir en japonés, escuchar, verdadero o falso) y
 * termina uniendo parejas.
 */
export function buildCuriosityPractice(c: Curiosity, opts: CuriosityBuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const own = curiosityPhrases(c);

  const intro: Exercise[] = [];
  for (const p of own) {
    const options = shuffle([p.es, ...others(p, own, 3, rng).map((o) => o.es)], rng);
    intro.push({ type: 'intro', phrase: p }, { type: 'pickMeaning', line: p, options, answer: p.es, phraseId: p.id });
  }

  const practice: Exercise[] = [];
  for (const p of sample(own, 2, rng)) {
    const options = shuffle([p, ...others(p, own, 2, rng)], rng);
    practice.push({ type: 'pickJapanese', es: p.es, options, answer: options.indexOf(p), phraseId: p.id });
  }
  if (opts.audio)
    for (const p of sample(own, 2, rng)) {
      const options = shuffle([p, ...others(p, own, 2, rng)], rng);
      practice.push({ type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id });
    }
  const tf = sample(own, 1, rng)[0];
  const fake = rng() < 0.5 ? others(tf, own, 1, rng)[0] : undefined;
  practice.push({ type: 'trueFalse', line: tf, es: fake ? fake.es : tf.es, answer: !fake, phraseId: tf.id });

  const pairs: Exercise = { type: 'match', pairs: shuffle(own, rng).map((p) => ({ jp: p, es: p.es, phraseId: p.id })) };
  return [...intro, ...shuffle(practice, rng), pairs];
}

/** Un ejercicio de repaso para una palabra de una curiosidad, o null si el id no es de ninguna. */
export function curiosityReviewExercise(id: string, opts: CuriosityBuildOptions): Exercise | null {
  const rng = opts.rng ?? Math.random;
  const c = CURIOSITIES.find((x) => id.startsWith(`${x.id}-`));
  const own = c ? curiosityPhrases(c) : [];
  const p = own.find((x) => x.id === id);
  if (!p) return null;
  const kinds = ['meaning', 'japanese', ...(opts.audio ? ['listen'] : [])];
  const kind = kinds[Math.floor(rng() * kinds.length)];
  if (kind === 'meaning') {
    const options = shuffle([p.es, ...others(p, own, 3, rng).map((o) => o.es)], rng);
    return { type: 'pickMeaning', line: p, options, answer: p.es, phraseId: p.id };
  }
  const options = shuffle([p, ...others(p, own, 2, rng)], rng);
  return kind === 'listen'
    ? { type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id }
    : { type: 'pickJapanese', es: p.es, options, answer: options.indexOf(p), phraseId: p.id };
}
