import { LESSON_UNIT, LESSONS, PHRASES, PHRASE_UNIT, lessonById, phrasesBefore, resolve } from '../data';
import { jpText, wordTokens } from '../data/line';
import type { Conversation, Exercise, Lesson, Line, Phrase, ResolvedConversation, Respond, Token } from '../types';
import type { PhraseStat } from './progress';
import { sample, shuffle, weightedSample, type Rng } from './random';

export interface BuildOptions {
  /** Hay voz japonesa disponible: se añaden ejercicios de escucha. */
  audio: boolean;
  rng?: Rng;
}

/** Partículas que pueden convertirse en un hueco a rellenar, con su lectura. */
export const PARTICLES: Record<string, string> = {
  は: 'wa', が: 'ga', を: 'o', に: 'ni', で: 'de', か: 'ka', も: 'mo', ね: 'ne', から: 'kara',
};

/** Partículas que no deben ofrecerse como distractor porque también podrían encajar. */
const CONFUSABLE: Record<string, string[]> = {
  は: ['が', 'も'],
  が: ['は', 'も'],
  も: ['は', 'が'],
  に: ['で'],
  で: ['に'],
  か: ['ね'],
  ね: ['か'],
};

const isParticle = (t: Token) => PARTICLES[t.jp] === t.ro;

function phrase(id: string): Phrase {
  const p = PHRASES[id];
  if (!p) throw new Error(`Frase desconocida: ${id}`);
  return p;
}

/** Frases para opciones incorrectas: primero las de la misma unidad, luego el resto. */
function distractorPool(target: Phrase, preferred: Phrase[]): Phrase[] {
  const sameUnit = Object.values(PHRASES).filter((p) => PHRASE_UNIT[p.id] === PHRASE_UNIT[target.id]);
  const seen = new Set<string>([target.id]);
  const out: Phrase[] = [];
  for (const p of [...preferred, ...sameUnit, ...Object.values(PHRASES)]) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    out.push(p);
  }
  return out;
}

function pickOthers(target: Phrase, preferred: Phrase[], n: number, rng: Rng): Phrase[] {
  const pool = distractorPool(target, preferred);
  const tjp = jpText(target);
  const firstChoices = pool.slice(0, Math.max(n + 3, 6)).filter((p) => p.es !== target.es && jpText(p) !== tjp);
  return sample(firstChoices, n, rng);
}

function pickMeaning(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const others = pickOthers(p, preferred, 3, rng).map((o) => o.es);
  return { type: 'pickMeaning', line: p, options: shuffle([p.es, ...others], rng), answer: p.es, phraseId: p.id };
}

function pickJapanese(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const options = shuffle([p, ...pickOthers(p, preferred, 2, rng)], rng);
  return { type: 'pickJapanese', es: p.es, options, answer: options.indexOf(p), phraseId: p.id };
}

function listen(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const options = shuffle([p, ...pickOthers(p, preferred, 2, rng)], rng);
  return { type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id };
}

function build(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const words = wordTokens(p);
  const used = new Set(words.map((t) => t.jp));
  const extra: Token[] = [];
  for (const other of shuffle(distractorPool(p, preferred).slice(0, 12), rng)) {
    for (const t of shuffle(wordTokens(other), rng)) {
      if (used.has(t.jp)) continue;
      used.add(t.jp);
      extra.push(t);
      break;
    }
    if (extra.length >= (words.length > 3 ? 3 : 2)) break;
  }
  return { type: 'build', es: p.es, line: p, tiles: shuffle([...words, ...extra], rng), phraseId: p.id };
}

function fill(p: Phrase, rng: Rng): Exercise | null {
  const candidates = p.tokens.map((t, i) => ({ t, i })).filter(({ t, i }) => i > 0 && isParticle(t));
  if (!candidates.length) return null;
  const { t, i } = sample(candidates, 1, rng)[0];
  const banned = new Set([t.jp, ...(CONFUSABLE[t.jp] ?? [])]);
  const wrong = sample(Object.keys(PARTICLES).filter((x) => !banned.has(x)), 2, rng);
  return { type: 'fill', line: p, blank: i, options: shuffle([t.jp, ...wrong], rng), phraseId: p.id };
}

function match(items: Phrase[], rng: Rng): Exercise {
  const unique: Phrase[] = [];
  for (const p of items) if (!unique.some((u) => u.es === p.es || jpText(u) === jpText(p))) unique.push(p);
  return { type: 'match', pairs: shuffle(unique, rng).slice(0, 5).map((p) => ({ jp: p, es: p.es })) };
}

export function resolveRespond(r: Respond, rng: Rng): Exercise {
  const answer = resolve(r.answer);
  const options = shuffle([answer, ...r.wrong.map(resolve)], rng);
  return {
    type: 'respond',
    npc: resolve(r.npc),
    context: r.context,
    options,
    answer: options.indexOf(answer),
    phraseId: typeof r.answer === 'string' ? r.answer : undefined,
  };
}

export function resolveConversation(c: Conversation, rng: Rng): ResolvedConversation {
  return {
    scene: c.scene,
    partner: c.partner,
    turns: c.turns.map((t) => {
      if ('npc' in t) return { npc: resolve(t.npc) };
      const answer = resolve(t.me.answer);
      const options = shuffle([answer, ...t.me.wrong.map(resolve)], rng);
      return { me: { options, answer: options.indexOf(answer), hint: t.me.hint } };
    }),
  };
}

/** Variante de práctica para una frase ya conocida. */
function practiceExercise(p: Phrase, preferred: Phrase[], opts: BuildOptions, rng: Rng): Exercise {
  const kinds: ((p: Phrase) => Exercise | null)[] = [
    (x) => pickMeaning(x, preferred, rng),
    (x) => pickJapanese(x, preferred, rng),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng) : null),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng) : null),
    (x) => fill(x, rng),
  ];
  if (opts.audio) kinds.push((x) => listen(x, preferred, rng));
  for (const k of shuffle(kinds, rng)) {
    const ex = k(p);
    if (ex) return ex;
  }
  return pickMeaning(p, preferred, rng);
}

export function buildLesson(lesson: Lesson, opts: BuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  if (lesson.kind === 'conversation') {
    return [{ type: 'conversation', conversation: resolveConversation(lesson.conversation!, rng) }];
  }

  const fresh = (lesson.phrases ?? []).map(phrase);
  const unit = LESSON_UNIT[lesson.id];
  const known = phrasesBefore(lesson.id).map(phrase);
  const knownInUnit = known.filter((p) => PHRASE_UNIT[p.id] === unit.id);
  const preferred = [...fresh, ...knownInUnit];

  // 1) Presentación: cada frase nueva seguida de una comprobación rápida.
  const intro: Exercise[] = [];
  for (const p of fresh) intro.push({ type: 'intro', phrase: p }, pickMeaning(p, preferred, rng));

  // 2) Práctica variada de lo nuevo y repaso de algo anterior.
  const practice: Exercise[] = [];
  for (const p of fresh) practice.push(wordTokens(p).length >= 2 ? build(p, preferred, rng) : pickJapanese(p, preferred, rng));
  if (opts.audio) for (const p of sample(fresh, 2, rng)) practice.push(listen(p, preferred, rng));
  let fills = 0;
  for (const p of shuffle(fresh, rng)) {
    if (fills >= 2) break;
    const ex = fill(p, rng);
    if (ex) {
      practice.push(ex);
      fills++;
    }
  }
  const reviewPool = knownInUnit.length >= 2 ? knownInUnit : known;
  for (const p of sample(reviewPool, 2, rng)) practice.push(practiceExercise(p, preferred, opts, rng));

  // 3) Parejas y, para terminar, situaciones de diálogo.
  const pairs = match([...fresh, ...sample(reviewPool, Math.max(0, 5 - fresh.length), rng)], rng);
  const respond = (lesson.respond ?? []).map((r) => resolveRespond(r, rng));

  return [...intro, ...shuffle(practice, rng), ...(pairs.type === 'match' && pairs.pairs.length >= 3 ? [pairs] : []), ...respond];
}

/**
 * Sesión de repaso: prioriza las frases con más fallos y las menos vistas,
 * y añade un par de situaciones de diálogo de lecciones completadas.
 */
export function buildPractice(
  completed: Record<string, unknown>,
  stats: Record<string, PhraseStat>,
  opts: BuildOptions,
): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const done = LESSONS.filter((l) => completed[l.id]);
  const learned = done.flatMap((l) => l.phrases ?? []).map(phrase);
  if (learned.length < 3) return [];

  const weight = (p: Phrase) => {
    const s = stats[p.id] ?? { seen: 0, wrong: 0 };
    return 1 + (3 * (s.wrong + 1)) / (s.seen + 2) + (s.seen < 3 ? 1 : 0);
  };
  const chosen = weightedSample(learned, weight, 7, rng);
  const exercises = chosen.map((p) => practiceExercise(p, learned, opts, rng));
  const responds = done.flatMap((l) => l.respond ?? []);
  for (const r of sample(responds, 2, rng)) exercises.push(resolveRespond(r, rng));
  const pairs = match(sample(learned, 5, rng), rng);
  return [...shuffle(exercises, rng), pairs];
}

/** Preguntas seguidas que hay que acertar para ganar un omamori. */
export const CHALLENGE_LENGTH = 10;

/**
 * Desafío del omamori: preguntas corregibles (sin presentaciones ni parejas)
 * sobre frases ya aprendidas. Recorre todas las frases antes de repetir alguna.
 */
export function buildChallenge(
  completed: Record<string, unknown>,
  stats: Record<string, PhraseStat>,
  opts: BuildOptions,
): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const done = LESSONS.filter((l) => completed[l.id]);
  const learned = done.flatMap((l) => l.phrases ?? []).map(phrase);
  if (learned.length < 3) return [];

  const weight = (p: Phrase) => {
    const s = stats[p.id] ?? { seen: 0, wrong: 0 };
    return 1 + (2 * (s.wrong + 1)) / (s.seen + 2);
  };
  const responds = done.flatMap((l) => l.respond ?? []);
  const nResponds = Math.min(responds.length, 2);
  const chosen: Phrase[] = [];
  while (chosen.length < CHALLENGE_LENGTH - nResponds) chosen.push(...weightedSample(learned, weight, CHALLENGE_LENGTH - nResponds - chosen.length, rng));
  const exercises = chosen.map((p) => practiceExercise(p, learned, opts, rng));
  for (const r of sample(responds, nResponds, rng)) exercises.push(resolveRespond(r, rng));
  return shuffle(exercises, rng);
}

export const buildLessonById = (id: string, opts: BuildOptions) => {
  const lesson = lessonById(id);
  return lesson ? buildLesson(lesson, opts) : [];
};

/** Convierte un ejercicio de escucha en uno de lectura con las mismas opciones. */
export function withoutAudio(ex: Exercise): Exercise {
  if (ex.type !== 'listen') return ex;
  return { type: 'pickJapanese', es: ex.line.es, options: ex.options, answer: ex.answer, phraseId: ex.phraseId };
}

/** Comprueba la respuesta de un ejercicio corregible. */
export function isCorrect(ex: Exercise, value: unknown): boolean {
  switch (ex.type) {
    case 'pickMeaning':
      return value === ex.answer;
    case 'pickJapanese':
    case 'listen':
    case 'respond':
      return value === ex.answer;
    case 'fill':
      return value === ex.line.tokens[ex.blank].jp;
    case 'build': {
      const chosen = (value as Token[] | undefined) ?? [];
      return chosen.map((t) => t.jp).join('') === wordTokens(ex.line).map((t) => t.jp).join('');
    }
    default:
      return true;
  }
}

/** Respuesta correcta para mostrarla tras un fallo. */
export function solutionOf(ex: Exercise): Line | string | null {
  switch (ex.type) {
    case 'pickMeaning':
      return ex.answer;
    case 'pickJapanese':
    case 'listen':
    case 'respond':
      return ex.options[ex.answer];
    case 'fill':
    case 'build':
      return ex.line;
    default:
      return null;
  }
}
