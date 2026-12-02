import { LESSON_UNIT, LESSONS, PHRASES, PHRASE_UNIT, lessonById, phrasesBefore, resolve } from '../data';
import { jpText, wordTokens } from '../data/line';
import type { Conversation, Exercise, Lesson, Line, Phrase, ResolvedConversation, Respond, Token, Unit } from '../types';
import { matchesLine } from './answer';
import type { PhraseStat } from './progress';
import { dayKey } from './dates';
import { sample, shuffle, weightedSample, type Rng } from './random';
import { isDue, overdue } from './srs';
import { reviewIds } from './reviewItems';
import { kanaReviewExercise } from './kanaBuilder';
import { kanjiReviewExercise } from './kanjiBuilder';
import { curiosityReviewExercise } from './curiosityBuilder';

export interface BuildOptions {
  /** Hay voz japonesa disponible: se añaden ejercicios de escucha. */
  audio: boolean;
  /** Se puede usar el micrófono: se añaden ejercicios de hablar. */
  speak?: boolean;
  /** Se añaden ejercicios de escribir con el teclado. */
  write?: boolean;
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
  // «たかい が、…» (es caro, pero…) y «たかい ね、…» también serían frases correctas.
  から: ['が', 'ね'],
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

/**
 * Ordenar fichas. Con `hard` (frases ya aprendidas) hay más fichas de distracción: no basta
 * con reconocer las piezas, hay que saber cuáles sobran.
 */
function build(p: Phrase, preferred: Phrase[], rng: Rng, hard = false): Exercise {
  const words = wordTokens(p);
  const used = new Set(words.map((t) => t.jp));
  const extra: Token[] = [];
  const want = (words.length > 3 ? 3 : 2) + (hard ? 2 : 0);
  for (const other of shuffle(distractorPool(p, preferred).slice(0, hard ? 16 : 12), rng)) {
    for (const t of shuffle(wordTokens(other), rng)) {
      if (used.has(t.jp)) continue;
      used.add(t.jp);
      extra.push(t);
      break;
    }
    if (extra.length >= want) break;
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

function dictation(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const b = build(p, preferred, rng) as Extract<Exercise, { type: 'build' }>;
  return { type: 'dictation', line: p, tiles: b.tiles, phraseId: p.id };
}

/** Verdadero o falso: la mitad de las veces la traducción es la de otra frase. */
function trueFalse(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const other = rng() < 0.5 ? pickOthers(p, preferred, 1, rng)[0] : undefined;
  return { type: 'trueFalse', line: p, es: other ? other.es : p.es, answer: !other, phraseId: p.id };
}

/** Palabras que no merece la pena esconder: aparecen en casi todas las frases. */
const STOP_WORDS = new Set(['です', 'ます', 'でした', 'ございます', 'ください', 'おねがいします', 'します', 'います', 'じゃ', 'ありません', 'さん', 'よ', 'の', 'と', 'へ', 'まで', 'あ', 'な']);

/** Palabras que significan casi lo mismo: nunca se ofrecen como distractor la una de la otra. */
const SYNONYMS = [
  ['なん', 'なに'],
  ['どこ', 'どちら'],
  ['すこし', 'ちょっと'],
  ['すみません', 'ごめんなさい'],
  ['すき', 'だいすき'],
  ['いい', 'だいじょうぶ'],
  ['すごい', 'すばらしい', 'きれい'],
  ['これ', 'それ', 'あれ'],
  ['この', 'その', 'あの'],
];

let texts: Set<string> | null = null;
const phraseTexts = () => (texts ??= new Set(Object.values(PHRASES).map(jpText)));

export const isContentWord = (t: Token) => !t.punct && !isParticle(t) && !STOP_WORDS.has(t.jp);

function word(p: Phrase, preferred: Phrase[], rng: Rng): Exercise | null {
  if (wordTokens(p).length < 2) return null;
  const candidates = p.tokens.map((t, i) => ({ t, i })).filter(({ t }) => isContentWord(t));
  if (!candidates.length) return null;
  const { t, i } = sample(candidates, 1, rng)[0];
  const inLine = new Set(p.tokens.map((x) => x.jp));
  const banned = new Set(SYNONYMS.filter((g) => g.includes(t.jp)).flat());
  const seen = new Set<string>();
  const pool: Token[] = [];
  for (const other of distractorPool(p, preferred).slice(0, 14))
    for (const x of wordTokens(other)) {
      if (!isContentWord(x) || inLine.has(x.jp) || banned.has(x.jp) || x.ro === t.ro || seen.has(x.jp)) continue;
      // Si con esta palabra sale otra frase del curso, también sería correcta.
      if (phraseTexts().has(p.tokens.map((y, k) => (k === i ? x.jp : y.jp)).join(''))) continue;
      seen.add(x.jp);
      pool.push(x);
    }
  if (pool.length < 2) return null;
  const options = shuffle([t, ...sample(pool, 2, rng)].map(({ jp, ro }) => ({ jp, ro })), rng);
  return { type: 'word', line: p, blank: i, options, phraseId: p.id };
}

/** Frases que no son demasiado largas para escribirlas enteras con el teclado del móvil. */
export const writable = (p: Line) => [...wordTokens(p).map((t) => t.jp).join('')].length <= 14;

function write(p: Phrase): Exercise {
  return { type: 'write', line: p, phraseId: p.id };
}

/** Decir la frase en voz alta; si no se puede hablar, se ordena (o se elige) en su lugar. */
function speak(p: Phrase, preferred: Phrase[], rng: Rng): Exercise {
  const fallback = wordTokens(p).length >= 2 ? build(p, preferred, rng) : pickJapanese(p, preferred, rng);
  return { type: 'speak', line: p, fallback, phraseId: p.id };
}

function match(items: Phrase[], rng: Rng): Exercise {
  const unique: Phrase[] = [];
  for (const p of items) if (!unique.some((u) => u.es === p.es || jpText(u) === jpText(p))) unique.push(p);
  return { type: 'match', pairs: shuffle(unique, rng).slice(0, 5).map((p) => ({ jp: p, es: p.es, phraseId: p.id })) };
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
      const phraseId = typeof t.me.answer === 'string' ? t.me.answer : undefined;
      return { me: { options, answer: options.indexOf(answer), hint: t.me.hint, phraseId } };
    }),
  };
}

/** Variante de práctica para una frase ya conocida. */
function practiceExercise(p: Phrase, preferred: Phrase[], opts: BuildOptions, rng: Rng): Exercise {
  const kinds: ((p: Phrase) => Exercise | null)[] = [
    (x) => pickMeaning(x, preferred, rng),
    (x) => pickJapanese(x, preferred, rng),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng, true) : null),
    (x) => (wordTokens(x).length >= 2 ? build(x, preferred, rng, true) : null),
    (x) => fill(x, rng),
    (x) => trueFalse(x, preferred, rng),
    (x) => word(x, preferred, rng),
  ];
  if (opts.audio) kinds.push((x) => listen(x, preferred, rng), (x) => (wordTokens(x).length >= 2 ? dictation(x, preferred, rng) : null));
  if (opts.write) kinds.push((x) => (writable(x) ? write(x) : null));
  if (opts.speak) kinds.push((x) => speak(x, preferred, rng));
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

  const reviewPool = knownInUnit.length >= 2 ? knownInUnit : known;

  // 2) Práctica variada de lo nuevo y repaso de algo anterior.
  const practice: Exercise[] = [];
  for (const p of fresh) practice.push(wordTokens(p).length >= 2 ? build(p, preferred, rng) : pickJapanese(p, preferred, rng));
  if (opts.audio) {
    // Una escucha y un dictado (si la frase tiene varias palabras).
    const [a, b] = sample(fresh, 2, rng);
    practice.push(listen(a, preferred, rng));
    if (b) practice.push(wordTokens(b).length >= 2 ? dictation(b, preferred, rng) : listen(b, preferred, rng));
  }
  // Producir, no solo reconocer: dos frases para escribir (una nueva y otra nueva o ya
  // aprendida, que hay que sacar de memoria) y otra para decir en voz alta. Con dos para
  // escribir sobra el verdadero o falso, que es lo más fácil de acertar al azar.
  const toWrite: Phrase[] = [];
  if (opts.write) {
    const newOnes = shuffle(fresh, rng).filter(writable);
    const oldOnes = shuffle(reviewPool, rng).filter(writable);
    toWrite.push(...[...newOnes, ...oldOnes].slice(0, 2));
  }
  if (toWrite.length < 2) practice.push(trueFalse(sample(fresh, 1, rng)[0], preferred, rng));
  for (const p of toWrite) practice.push(write(p));
  if (opts.speak) practice.push(speak(sample(fresh, 1, rng)[0], preferred, rng));
  for (const p of shuffle(fresh, rng)) {
    const ex = word(p, preferred, rng);
    if (ex) {
      practice.push(ex);
      break;
    }
  }
  let fills = 0;
  for (const p of shuffle(fresh, rng)) {
    if (fills >= 2) break;
    const ex = fill(p, rng);
    if (ex) {
      practice.push(ex);
      fills++;
    }
  }
  const reviewOthers = reviewPool.filter((p) => !toWrite.includes(p));
  // El repaso de lo anterior ya no añade más frases para escribir: con dos basta.
  const reviewOpts = toWrite.length ? { ...opts, write: false } : opts;
  for (const p of sample(reviewOthers.length >= 2 ? reviewOthers : reviewPool, 2, rng)) practice.push(practiceExercise(p, preferred, reviewOpts, rng));

  // 3) Parejas y, para terminar, situaciones de diálogo.
  const pairs = match([...fresh, ...sample(reviewPool, Math.max(0, 5 - fresh.length), rng)], rng);
  const respond = (lesson.respond ?? []).map((r) => resolveRespond(r, rng));

  return [...intro, ...shuffle(practice, rng), ...(pairs.type === 'match' && pairs.pairs.length >= 3 ? [pairs] : []), ...respond];
}

/** Frases por sesión de repaso: al menos PRACTICE_MIN y, si hay muchas pendientes, hasta PRACTICE_MAX. */
export const PRACTICE_MIN = 7;
export const PRACTICE_MAX = 10;

/**
 * Sesión de repaso: primero lo que toca (repaso espaciado), lo más atrasado antes; si
 * falta, completa con lo que más se falla y lo menos visto. Entra todo lo aprendido:
 * frases de la ruta, kana, kanji y vocabulario de las curiosidades. Si hay frases de
 * la ruta, añade un par de situaciones de diálogo y unas parejas.
 */
export function buildPractice(
  completed: Record<string, unknown>,
  stats: Record<string, PhraseStat>,
  opts: BuildOptions,
  today = dayKey(),
): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const done = LESSONS.filter((l) => completed[l.id]);
  const learned = done.flatMap((l) => l.phrases ?? []).map(phrase);
  const ids = reviewIds(completed);
  if (ids.length < 3) return [];

  const due = ids
    .filter((id) => isDue(stats[id], today))
    .sort((a, b) => overdue(stats[b], today) - overdue(stats[a], today) || (stats[a]?.box ?? 0) - (stats[b]?.box ?? 0));
  const chosen = due.slice(0, PRACTICE_MAX);
  const weight = (id: string) => {
    const s = stats[id] ?? { seen: 0, wrong: 0 };
    return 1 + (3 * (s.wrong + 1)) / (s.seen + 2) + (s.seen < 3 ? 1 : 0);
  };
  const rest = ids.filter((id) => !chosen.includes(id));
  chosen.push(...weightedSample(rest, weight, PRACTICE_MIN - chosen.length, rng));
  const exercises = chosen.map((id) => reviewExercise(id, learned, opts, rng)).filter((ex): ex is Exercise => !!ex);
  const responds = done.flatMap((l) => l.respond ?? []);
  for (const r of sample(responds, 2, rng)) exercises.push(resolveRespond(r, rng));
  const pairs = learned.length >= 3 ? match(sample(learned, 5, rng), rng) : null;
  return [...shuffle(exercises, rng), ...(pairs && pairs.type === 'match' && pairs.pairs.length >= 3 ? [pairs] : [])];
}

/** El ejercicio de repaso de cualquier cosa aprendida, según su id. */
function reviewExercise(id: string, learned: Phrase[], opts: BuildOptions, rng: Rng): Exercise | null {
  if (PHRASES[id]) return practiceExercise(PHRASES[id], learned, opts, rng);
  if (id.startsWith('kana:')) return kanaReviewExercise(id, rng);
  if (id.startsWith('kanji:')) return kanjiReviewExercise(id, rng);
  return curiosityReviewExercise(id, { audio: opts.audio, rng });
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
  buildOpts: BuildOptions,
): Exercise[] {
  // Solo preguntas de tocar: un error del teclado o del micrófono no debe hacer perder el desafío.
  const opts: BuildOptions = { ...buildOpts, speak: false, write: false };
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

/** Preguntas del examen de línea y fallos que se permiten para aprobarlo. */
export const EXAM_LENGTH = 12;
export const EXAM_ALLOWED_MISTAKES = 2;

/**
 * Examen para saltar una línea: preguntas de tocar (como el desafío) sobre las frases de
 * todas sus lecciones, repartidas entre ellas, y un par de situaciones de diálogo.
 */
export function buildLineExam(unit: Unit, buildOpts: BuildOptions): Exercise[] {
  const opts: BuildOptions = { ...buildOpts, speak: false, write: false };
  const rng = opts.rng ?? Math.random;
  const lessons = unit.lessons.filter((l) => l.phrases?.length);
  if (!lessons.length) return [];
  const pool = [...phrasesBefore(lessons[0].id).map(phrase), ...lessons.flatMap((l) => l.phrases!).map(phrase)];
  const responds = unit.lessons.flatMap((l) => l.respond ?? []);
  const nResponds = Math.min(responds.length, 2);
  // Por turnos, una frase de cada lección, para que el examen cubra toda la línea.
  const queues = lessons.map((l) => shuffle(l.phrases!, rng));
  const chosen: string[] = [];
  while (chosen.length < EXAM_LENGTH - nResponds && queues.some((q) => q.length))
    for (const q of shuffle(queues, rng)) if (q.length && chosen.length < EXAM_LENGTH - nResponds) chosen.push(q.pop()!);
  const exercises = chosen.map((id) => practiceExercise(phrase(id), pool, opts, rng));
  for (const r of sample(responds, nResponds, rng)) exercises.push(resolveRespond(r, rng));
  return shuffle(exercises, rng);
}

export const buildLessonById = (id: string, opts: BuildOptions) => {
  const lesson = lessonById(id);
  return lesson ? buildLesson(lesson, opts) : [];
};

/** Cambia un ejercicio de hablar por su alternativa («no puedo hablar ahora»). */
export const withoutMic = (ex: Exercise): Exercise => (ex.type === 'speak' ? ex.fallback : ex);

/** Convierte un ejercicio de escucha en uno de lectura con las mismas opciones. */
export function withoutAudio(ex: Exercise): Exercise {
  if (ex.type === 'kana' && ex.mode === 'listen') return { ...ex, mode: 'find' };
  if (ex.type === 'dictation') return { type: 'build', es: ex.line.es, line: ex.line, tiles: ex.tiles, phraseId: ex.phraseId };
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
    case 'word':
      return value === ex.line.tokens[ex.blank].jp;
    case 'trueFalse':
    case 'kana':
    case 'kanji':
      return value === ex.answer;
    case 'write':
      return typeof value === 'string' && matchesLine(ex.line, value);
    case 'build':
    case 'dictation': {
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
    case 'dictation':
    case 'word':
    case 'trueFalse':
    case 'write':
      return ex.line;
    case 'kanji':
      return ex.solution;
    case 'kana': {
      const { jp, ro } = ex.line.tokens[0];
      if (ex.mode === 'find' || ex.mode === 'listen') return `«${ro}» se escribe ${jp}`;
      return `${jp} se lee «${ro}»${ex.line.es ? ` (${ex.line.es})` : ''}`;
    }
    default:
      return null;
  }
}
