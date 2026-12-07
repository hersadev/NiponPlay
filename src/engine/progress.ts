import { LESSONS, UNITS } from '../data';
import { reviewIds } from './reviewItems';
import { ACHIEVEMENTS } from '../data/achievements';
import { KANA_LINES } from '../data/kana';
import { KANJI_LESSONS, KANJI_LINES } from '../data/kanjiLine';
import { STORIES } from '../data/stories';
import { addDays, dayKey, diffDays } from './dates';
import { INTERVALS, isDue, overdue, reschedule, type Schedule } from './srs';
import { addFreeze, emptyStreak, reconcile, registerActivity, type StreakState } from './streak';
import { FULL_XP_TIMES, hintXpLoss, levelOf, sessionXp } from './xp';
import type { Unit, Voice } from '../types';

export interface Settings {
  romaji: boolean;
  voice: boolean;
  rate: number;
  sfx: boolean;
  vibrate: boolean;
  /** Marca de tiempo hasta la que el audio está en pausa («no puedo escuchar ahora»). */
  audioPausedUntil: number;
  /** Usar las voces grabadas (VOICEVOX) en lugar de la voz del móvil. */
  recordedVoices: boolean;
  /** Mostrar las palabras con kanji (si no, todo en kana). */
  kanji: boolean;
  /** Con kanji: la lectura en pequeño encima (furigana). */
  furigana: boolean;
  /** Ejercicios de escribir la frase con el teclado. */
  writing: boolean;
  /** Ejercicios de decir la frase en voz alta (reconocimiento de voz). */
  speaking: boolean;
  /** Marca de tiempo hasta la que el micrófono está en pausa («no puedo hablar ahora»). */
  micPausedUntil: number;
  /** Tema de colores: «auto» sigue al sistema. */
  theme: 'auto' | 'light' | 'dark';
  /** Voz con la que habla Alex, el protagonista de las historias. */
  heroVoice: Voice;
}

/** Minutos que dura la pausa de audio. */
export const AUDIO_PAUSE_MINUTES = 60;

/** La voz está activada y no en pausa. */
export const audioActive = (s: Settings, now = Date.now()) => s.voice && now >= (s.audioPausedUntil ?? 0);

/** Los ejercicios de hablar están activados y no en pausa. */
export const micActive = (s: Settings, now = Date.now()) => s.speaking && now >= (s.micPausedUntil ?? 0);

export interface LessonRecord {
  times: number;
  /** Mejor precisión (0–1). */
  best: number;
  firstAt: string;
  lastAt: string;
  /** Se marcó como hecha al aprobar el examen de su línea, sin hacerla (hasta que se haga). */
  skipped?: boolean;
}

export interface PhraseStat extends Partial<Schedule> {
  seen: number;
  wrong: number;
}

export interface Progress {
  version: 1;
  onboarded: boolean;
  /** Cómo quiere que le llamen (vacío si no lo ha dicho). */
  name: string;
  /** Ya se le ha preguntado el nombre (en la bienvenida o, si es de antes, en la principal). */
  askedName: boolean;
  /** Ya ha abierto «Primeros pasos» (o dijo en la bienvenida que no lo necesita). */
  basicsSeen: boolean;
  /** Tarjetas del kit de viaje fijadas arriba («Mis frases»), por id. */
  kitPinned: string[];
  /** Cuándo se exportó la última copia (ISO), o null si nunca. */
  lastBackupAt: string | null;
  dailyGoal: number;
  xp: number;
  completed: Record<string, LessonRecord>;
  dayXp: Record<string, number>;
  streak: StreakState;
  stats: Record<string, PhraseStat>;
  achievements: Record<string, string>;
  /**
   * Día (YYYY-MM-DD) en que se gastó el intento del desafío del omamori: se marca al empezarlo,
   * así que fallar o abandonar impide repetirlo hasta el día siguiente.
   */
  challengeFailedOn: string | null;
  /** Día en que se ganó el último omamori con el desafío (hay que esperar CHALLENGE_COOLDOWN_DAYS). */
  challengeWonOn: string | null;
  counters: {
    lessons: number;
    perfect: number;
    practice: number;
    goalDays: number;
    early: number;
    night: number;
    stories: number;
    /** Omamori ganados superando el desafío. */
    challenges: number;
  };
  settings: Settings;
}

/**
 * La línea que se puede saltar con un examen: la de la próxima estación (las lecciones se
 * desbloquean de una en una, así que solo se salta hacia delante y de línea en línea).
 * Null si ya está todo hecho o si a la línea solo le quedan conversaciones: no hay frases nuevas que preguntar.
 */
export function examLine(completed: Record<string, unknown>): Unit | null {
  const next = LESSONS.find((l) => !completed[l.id]);
  const unit = next ? UNITS.find((u) => u.lessons.includes(next)) : undefined;
  return unit && unit.lessons.some((l) => !completed[l.id] && l.phrases?.length) ? unit : null;
}

/** Líneas completas que hacen falta para poder conseguir omamori (A y B). */
export const LINES_FOR_OMAMORI = 2;
export const linesCompleted = (completed: Record<string, unknown>) => UNITS.filter((u) => u.lessons.every((l) => completed[l.id])).length;
export const canEarnOmamori = (p: Pick<Progress, 'completed'>) => linesCompleted(p.completed) >= LINES_FOR_OMAMORI;

export const GOALS = [
  { xp: 10, label: 'Paseo', detail: '1 lección al día' },
  { xp: 20, label: 'Trayecto', detail: '2 lecciones al día' },
  { xp: 30, label: 'Viaje', detail: '3 lecciones al día' },
  { xp: 50, label: 'Expedición', detail: '5 lecciones al día' },
];

export function initialProgress(): Progress {
  return {
    version: 1,
    onboarded: false,
    name: '',
    askedName: false,
    basicsSeen: false,
    kitPinned: [],
    lastBackupAt: null,
    dailyGoal: 20,
    xp: 0,
    completed: {},
    dayXp: {},
    streak: emptyStreak(),
    stats: {},
    achievements: {},
    challengeFailedOn: null,
    challengeWonOn: null,
    counters: { lessons: 0, perfect: 0, practice: 0, goalDays: 0, early: 0, night: 0, stories: 0, challenges: 0 },
    settings: {
      romaji: true,
      voice: true,
      rate: 1,
      sfx: true,
      vibrate: true,
      audioPausedUntil: 0,
      recordedVoices: false,
      kanji: false,
      furigana: true,
      writing: true,
      speaking: true,
      micPausedUntil: 0,
      theme: 'auto',
      heroVoice: 'f',
    },
  };
}

/** Completa con valores por defecto un progreso guardado por una versión anterior. */
export function migrate(raw: unknown): Progress {
  const base = initialProgress();
  if (!raw || typeof raw !== 'object') return base;
  const p = moveSurvivalLesson(raw as Partial<Progress>);
  return {
    ...base,
    ...p,
    stats: backfillSchedule(p.completed ?? {}, p.stats ?? {}),
    kitPinned: Array.isArray(p.kitPinned) ? p.kitPinned.filter((id) => typeof id === 'string') : [],
    streak: { ...base.streak, ...p.streak },
    counters: { ...base.counters, ...p.counters },
    settings: { ...base.settings, ...p.settings },
    version: 1,
  };
}

/** Frases que estaban en la línea u5 y ahora abren la línea u21 («Cuando no entiendes»). */
const MOVED_PHRASES: Record<string, string> = {
  'u5-wakarimasen': 'u21-wakarimasen',
  'u5-mouichido': 'u21-mouichido',
  'u5-yukkuri': 'u21-yukkuri',
};

/**
 * La antigua estación u5-l4 enseñaba esas tres frases y ahora enseña otras. Quien la hizo ya las
 * sabe: su registro pasa a u21-l1 (la estación que las enseña ahora), u5-l4 queda por hacer y el
 * repaso de cada frase sigue con su nuevo id. Con u21-l1 ya hecha no se toca nada.
 */
function moveSurvivalLesson(p: Partial<Progress>): Partial<Progress> {
  const completed = p.completed;
  if (!completed?.['u5-l4'] || completed['u21-l1']) return p;
  const { 'u5-l4': rec, ...rest } = completed;
  const stats = { ...p.stats };
  for (const [from, to] of Object.entries(MOVED_PHRASES)) {
    if (stats[from] && !stats[to]) stats[to] = stats[from];
    delete stats[from];
  }
  return { ...p, completed: { ...rest, 'u21-l1': rec }, stats };
}

/**
 * Frases aprendidas con una versión sin repaso espaciado: se les pone calendario
 * como si se hubieran aprendido el último día que se hizo su lección.
 */
function backfillSchedule(completed: Record<string, LessonRecord>, stats: Record<string, PhraseStat>): Record<string, PhraseStat> {
  let out = stats;
  for (const lesson of LESSONS) {
    const rec = completed[lesson.id];
    if (!rec) continue;
    const at = new Date(rec.lastAt);
    const day = Number.isNaN(at.getTime()) ? dayKey() : dayKey(at);
    for (const id of lesson.phrases ?? []) {
      if (out[id]?.due) continue;
      if (out === stats) out = { ...stats };
      out[id] = { ...(out[id] ?? { seen: 0, wrong: 0 }), ...reschedule(undefined, false, day) };
    }
  }
  return out;
}

/** Lo aprendido (frases, kana, kanji, palabras) a lo que le toca repaso hoy, lo más atrasado primero. */
export function duePhrases(p: Pick<Progress, 'completed' | 'stats'>, today = dayKey()): string[] {
  return reviewIds(p.completed)
    .filter((id) => isDue(p.stats[id], today))
    .sort((a, b) => overdue(p.stats[b], today) - overdue(p.stats[a], today) || (p.stats[a].box ?? 0) - (p.stats[b].box ?? 0));
}

/** Próximo día con repasos pendientes (después de hoy) y cuántos tocan ese día. */
export function nextReview(p: Pick<Progress, 'completed' | 'stats'>, today = dayKey()): { day: string; count: number } | null {
  let day: string | null = null;
  let count = 0;
  for (const id of reviewIds(p.completed)) {
    const due = p.stats[id]?.due;
    if (!due || diffDays(today, due) <= 0) continue;
    if (!day || diffDays(due, day) > 0) {
      day = due;
      count = 1;
    } else if (due === day) count++;
  }
  return day ? { day, count } : null;
}

export interface SessionResult {
  kind: 'learn' | 'conversation' | 'practice' | 'story' | 'curiosity' | 'exam';
  lessonId?: string;
  /** Examen de línea aprobado: estas lecciones quedan hechas sin hacerlas. */
  skipLessons?: string[];
  /** Preguntas corregidas (incluye cada turno de una conversación). */
  graded: number;
  mistakes: number;
  /** Pistas pedidas al escribir: cada una resta un tercio de lo que vale ese ejercicio. */
  hints?: number;
  /** Aciertos y fallos por frase durante la sesión. */
  phrases: Record<string, PhraseStat>;
  finishedAt: Date;
}

export interface SessionSummary {
  xp: number;
  /** Puntos que se han perdido por pedir pistas (ya descontados de `xp`). */
  hintXp: number;
  /** Ha dado menos puntos: lección repetida muchas veces o repaso sin frases pendientes. */
  reduced: boolean;
  perfect: boolean;
  accuracy: number;
  streak: number;
  streakExtended: boolean;
  earnedFreeze: boolean;
  goalReachedNow: boolean;
  todayXp: number;
  levelBefore: number;
  levelAfter: number;
  newAchievements: string[];
  /** Hitos que se han alcanzado con esta sesión (solo la primera vez). */
  milestones: Milestone[];
  /** Era una lección de hiragana, katakana o kanji. */
  kana: boolean;
}

/**
 * - unit: todas las estaciones de una línea de la ruta.
 * - kanaLine: todas las lecciones de hiragana o de katakana.
 * - kanjiLine: todas las estaciones de una línea de kanji (N5 o N4).
 * - route: todas las líneas de la ruta.
 * - stories: todas las historias.
 */
export type Milestone = { kind: 'unit'; id: string } | { kind: 'kanaLine'; id: string } | { kind: 'kanjiLine'; id: string } | { kind: 'route' } | { kind: 'stories' };

const allDone = (ids: { id: string }[], completed: Record<string, unknown>) => ids.every((l) => completed[l.id]);

/** Hitos que se cumplen con `after` y no se cumplían con `before`. */
export function newMilestones(before: Record<string, unknown>, after: Record<string, unknown>): Milestone[] {
  const out: Milestone[] = [];
  for (const u of UNITS) if (!allDone(u.lessons, before) && allDone(u.lessons, after)) out.push({ kind: 'unit', id: u.id });
  for (const k of KANA_LINES) if (!allDone(k.lessons, before) && allDone(k.lessons, after)) out.push({ kind: 'kanaLine', id: k.id });
  for (const k of KANJI_LINES) if (!allDone(k.lessons, before) && allDone(k.lessons, after)) out.push({ kind: 'kanjiLine', id: k.id });
  if (!allDone(LESSONS, before) && allDone(LESSONS, after)) out.push({ kind: 'route' });
  if (!allDone(STORIES, before) && allDone(STORIES, after)) out.push({ kind: 'stories' });
  return out;
}

export function applySession(p: Progress, r: SessionResult): { progress: Progress; summary: SessionSummary } {
  const today = dayKey(r.finishedAt);
  const perfect = r.mistakes === 0;
  const accuracy = r.graded ? Math.max(0, (r.graded - r.mistakes) / r.graded) : 1;
  // Menos puntos al repetir una y otra vez lo mismo, o al repasar sin nada pendiente.
  const reduced =
    r.kind === 'practice'
      ? !Object.keys(r.phrases).some((id) => isDue(p.stats[id], today))
      : !!r.lessonId && (p.completed[r.lessonId]?.times ?? 0) >= FULL_XP_TIMES;
  const full = sessionXp(r.kind, perfect, reduced);
  const hintXp = hintXpLoss(full, r.graded, r.hints ?? 0);
  const xp = full - hintXp;

  const prevToday = p.dayXp[today] ?? 0;
  const todayXp = prevToday + xp;
  const goalReachedNow = prevToday < p.dailyGoal && todayXp >= p.dailyGoal;


  let stats = mergeStats(p.stats, r.phrases, today);

  const completed = { ...p.completed };
  const at = r.finishedAt.toISOString();
  if (r.lessonId) {
    const old = completed[r.lessonId];
    // Hacer de verdad una lección saltada le quita la marca.
    completed[r.lessonId] = old
      ? { times: old.times + 1, best: old.skipped ? accuracy : Math.max(old.best, accuracy), firstAt: old.firstAt, lastAt: at }
      : { times: 1, best: accuracy, firstAt: at, lastAt: at };
  }
  if (r.skipLessons?.length) {
    for (const id of r.skipLessons) completed[id] ??= { times: 0, best: accuracy, firstAt: at, lastAt: at, skipped: true };
    stats = scheduleSkipped(stats, r.skipLessons, r.phrases, today);
  }

  // El omamori de cada FREEZE_EVERY días de racha solo se gana con las líneas A y B completas.
  const activity = registerActivity(p.streak, today, canEarnOmamori({ completed }));

  const hour = r.finishedAt.getHours();
  const next: Progress = {
    ...p,
    xp: p.xp + xp,
    dayXp: { ...p.dayXp, [today]: todayXp },
    streak: activity.streak,
    stats,
    completed,
    counters: {
      // Las lecciones saltadas con un examen no cuentan como hechas para los sellos de lecciones.
      lessons: p.counters.lessons + (r.kind === 'learn' || r.kind === 'conversation' ? 1 : 0),
      perfect: p.counters.perfect + (perfect ? 1 : 0),
      practice: p.counters.practice + (r.kind === 'practice' ? 1 : 0),
      goalDays: p.counters.goalDays + (goalReachedNow ? 1 : 0),
      early: p.counters.early + (hour >= 5 && hour < 8 ? 1 : 0),
      night: p.counters.night + (hour >= 23 || hour < 4 ? 1 : 0),
      stories: p.counters.stories + (r.kind === 'story' ? 1 : 0),
      challenges: p.counters.challenges,
    },
  };

  const unlocked = unlockAchievements(next, r.finishedAt);

  return {
    progress: unlocked.progress,
    summary: {
      xp,
      hintXp,
      reduced,
      perfect,
      accuracy,
      streak: activity.streak.current,
      streakExtended: activity.extended,
      earnedFreeze: activity.earnedFreeze,
      goalReachedNow,
      todayXp,
      levelBefore: levelOf(p.xp),
      levelAfter: levelOf(next.xp),
      newAchievements: unlocked.ids,
      milestones: newMilestones(p.completed, completed),
      kana: !!r.lessonId && (KANA_LINES.some((k) => k.lessons.some((l) => l.id === r.lessonId)) || KANJI_LESSONS.some((l) => l.id === r.lessonId)),
    },
  };
}

/** Suma lo visto y fallado en una sesión y vuelve a programar el repaso de cada cosa. */
function mergeStats(base: Record<string, PhraseStat>, phrases: Record<string, PhraseStat>, today: string): Record<string, PhraseStat> {
  const stats = { ...base };
  for (const [id, s] of Object.entries(phrases)) {
    const old = stats[id] ?? { seen: 0, wrong: 0 };
    stats[id] = { seen: old.seen + s.seen, wrong: old.wrong + s.wrong, ...reschedule(old, s.wrong > 0, today) };
  }
  return stats;
}

/**
 * Frases de las lecciones saltadas con el examen: entran en el repaso. Las falladas en el
 * examen ya vuelven mañana; el resto, que se da por sabido, se reparte en los días
 * siguientes para no acumular decenas de repasos el mismo día.
 */
function scheduleSkipped(stats: Record<string, PhraseStat>, lessonIds: string[], asked: Record<string, PhraseStat>, today: string): Record<string, PhraseStat> {
  const out = { ...stats };
  const ids = LESSONS.filter((l) => lessonIds.includes(l.id)).flatMap((l) => l.phrases ?? []);
  ids.forEach((id, i) => {
    if (asked[id]?.wrong) return;
    const old = out[id] ?? { seen: 0, wrong: 0 };
    out[id] = { ...old, box: 1, last: today, due: addDays(today, INTERVALS[1] + (i % SKIP_SPREAD_DAYS)) };
  });
  return out;
}

/** Días entre los que se reparten los primeros repasos de una línea saltada. */
const SKIP_SPREAD_DAYS = 6;

/**
 * Sesión que no se ha terminado (sin vidas, abandonada o el desafío): no da puntos ni
 * cuenta para la racha, pero lo que se ha practicado (y sobre todo lo que se ha
 * fallado) sí llega al repaso.
 */
export function applyStats(p: Progress, phrases: Record<string, PhraseStat>, at = new Date()): Progress {
  if (!Object.keys(phrases).length) return p;
  return { ...p, stats: mergeStats(p.stats, phrases, dayKey(at)) };
}

/** Marca como conseguidos los logros que ya se cumplen. */
export function unlockAchievements(p: Progress, at: Date): { progress: Progress; ids: string[] } {
  const ids = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && a.done(p)).map((a) => a.id);
  if (!ids.length) return { progress: p, ids };
  const achievements = { ...p.achievements };
  for (const id of ids) achievements[id] = at.toISOString();
  return { progress: { ...p, achievements }, ids };
}

/** Desafío del omamori superado: un amuleto más (hasta el máximo). */
export function applyChallengeWin(p: Progress, at = new Date()): { progress: Progress; newAchievements: string[]; earned: boolean } {
  const earned = canEarnOmamori(p) && p.streak.freezes === 0 && !challengeAvailableFrom(p, at);
  const next: Progress = {
    ...p,
    challengeWonOn: earned ? dayKey(at) : p.challengeWonOn,
    streak: earned ? addFreeze(p.streak) : p.streak,
    counters: { ...p.counters, challenges: p.counters.challenges + (earned ? 1 : 0) },
  };
  const unlocked = unlockAchievements(next, at);
  return { progress: unlocked.progress, newAchievements: unlocked.ids, earned };
}

/** Al abrir la app: aplica protectores o reinicia la racha si se saltaron días. */
export function reconcileOnOpen(p: Progress, now = new Date()): { progress: Progress; usedFreezes: number; lost: number } {
  const r = reconcile(p.streak, dayKey(now));
  if (r.streak === p.streak) return { progress: p, usedFreezes: 0, lost: 0 };
  return { progress: { ...p, streak: r.streak }, usedFreezes: r.usedFreezes, lost: r.lost };
}

/** Días que hay que esperar entre dos omamori ganados con el desafío. */
export const CHALLENGE_COOLDOWN_DAYS = 4;

/**
 * - locked: faltan las líneas A y B.
 * - hasOmamori: el desafío solo se puede hacer sin ningún omamori activo.
 * - cooldown: se ganó uno con el desafío hace menos de 4 días.
 * - failedToday: ya se intentó hoy (fallado o abandonado); se puede volver a intentar mañana.
 */
export type ChallengeStatus = 'available' | 'locked' | 'hasOmamori' | 'cooldown' | 'failedToday' | 'needsLessons';

/** Día a partir del cual se puede volver a ganar un omamori con el desafío (o null si ya se puede). */
export function challengeAvailableFrom(p: Progress, now = new Date()): string | null {
  if (!p.challengeWonOn) return null;
  const from = addDays(p.challengeWonOn, CHALLENGE_COOLDOWN_DAYS);
  return diffDays(dayKey(now), from) > 0 ? from : null;
}

/** Si se puede intentar hoy el desafío del omamori, y si no, por qué. */
export function challengeStatus(p: Progress, learnedPhrases: number, now = new Date()): ChallengeStatus {
  if (!canEarnOmamori(p)) return 'locked';
  if (p.streak.freezes > 0) return 'hasOmamori';
  if (challengeAvailableFrom(p, now)) return 'cooldown';
  if (learnedPhrases < 3) return 'needsLessons';
  if (p.challengeFailedOn === dayKey(now)) return 'failedToday';
  return 'available';
}
