import { ACHIEVEMENTS } from '../data/achievements';
import { dayKey } from './dates';
import { addFreeze, emptyStreak, MAX_FREEZES, reconcile, registerActivity, type StreakState } from './streak';
import { levelOf, XP } from './xp';

export interface Settings {
  romaji: boolean;
  voice: boolean;
  rate: number;
  sfx: boolean;
  vibrate: boolean;
  /** Marca de tiempo hasta la que el audio está en pausa («no puedo escuchar ahora»). */
  audioPausedUntil: number;
}

/** Minutos que dura la pausa de audio. */
export const AUDIO_PAUSE_MINUTES = 60;

/** La voz está activada y no en pausa. */
export const audioActive = (s: Settings, now = Date.now()) => s.voice && now >= (s.audioPausedUntil ?? 0);

export interface LessonRecord {
  times: number;
  /** Mejor precisión (0–1). */
  best: number;
  firstAt: string;
  lastAt: string;
}

export interface PhraseStat {
  seen: number;
  wrong: number;
}

export interface Progress {
  version: 1;
  onboarded: boolean;
  dailyGoal: number;
  xp: number;
  completed: Record<string, LessonRecord>;
  dayXp: Record<string, number>;
  streak: StreakState;
  stats: Record<string, PhraseStat>;
  achievements: Record<string, string>;
  /** Día (YYYY-MM-DD) en que se falló el desafío del omamori: no se puede repetir hasta el día siguiente. */
  challengeFailedOn: string | null;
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
    dailyGoal: 20,
    xp: 0,
    completed: {},
    dayXp: {},
    streak: emptyStreak(),
    stats: {},
    achievements: {},
    challengeFailedOn: null,
    counters: { lessons: 0, perfect: 0, practice: 0, goalDays: 0, early: 0, night: 0, stories: 0, challenges: 0 },
    settings: { romaji: true, voice: true, rate: 1, sfx: true, vibrate: true, audioPausedUntil: 0 },
  };
}

/** Completa con valores por defecto un progreso guardado por una versión anterior. */
export function migrate(raw: unknown): Progress {
  const base = initialProgress();
  if (!raw || typeof raw !== 'object') return base;
  const p = raw as Partial<Progress>;
  return {
    ...base,
    ...p,
    streak: { ...base.streak, ...p.streak },
    counters: { ...base.counters, ...p.counters },
    settings: { ...base.settings, ...p.settings },
    version: 1,
  };
}

export interface SessionResult {
  kind: 'learn' | 'conversation' | 'practice' | 'story';
  lessonId?: string;
  /** Preguntas corregidas (incluye cada turno de una conversación). */
  graded: number;
  mistakes: number;
  /** Aciertos y fallos por frase durante la sesión. */
  phrases: Record<string, PhraseStat>;
  finishedAt: Date;
}

export interface SessionSummary {
  xp: number;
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
}

export function applySession(p: Progress, r: SessionResult): { progress: Progress; summary: SessionSummary } {
  const today = dayKey(r.finishedAt);
  const perfect = r.mistakes === 0;
  const accuracy = r.graded ? Math.max(0, (r.graded - r.mistakes) / r.graded) : 1;
  const xp = XP[r.kind] + (perfect ? XP.perfectBonus : 0);

  const prevToday = p.dayXp[today] ?? 0;
  const todayXp = prevToday + xp;
  const goalReachedNow = prevToday < p.dailyGoal && todayXp >= p.dailyGoal;

  const activity = registerActivity(p.streak, today);

  const stats = { ...p.stats };
  for (const [id, s] of Object.entries(r.phrases)) {
    const old = stats[id] ?? { seen: 0, wrong: 0 };
    stats[id] = { seen: old.seen + s.seen, wrong: old.wrong + s.wrong };
  }

  const completed = { ...p.completed };
  if (r.lessonId) {
    const old = completed[r.lessonId];
    const at = r.finishedAt.toISOString();
    completed[r.lessonId] = old
      ? { ...old, times: old.times + 1, best: Math.max(old.best, accuracy), lastAt: at }
      : { times: 1, best: accuracy, firstAt: at, lastAt: at };
  }

  const hour = r.finishedAt.getHours();
  const next: Progress = {
    ...p,
    xp: p.xp + xp,
    dayXp: { ...p.dayXp, [today]: todayXp },
    streak: activity.streak,
    stats,
    completed,
    counters: {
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
    },
  };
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
  const earned = p.streak.freezes < MAX_FREEZES;
  const next: Progress = {
    ...p,
    streak: addFreeze(p.streak),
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

export type ChallengeStatus = 'available' | 'full' | 'failedToday' | 'needsLessons';

/** Si se puede intentar hoy el desafío del omamori, y si no, por qué. */
export function challengeStatus(p: Progress, learnedPhrases: number, now = new Date()): ChallengeStatus {
  if (p.streak.freezes >= MAX_FREEZES) return 'full';
  if (learnedPhrases < 3) return 'needsLessons';
  if (p.challengeFailedOn === dayKey(now)) return 'failedToday';
  return 'available';
}
