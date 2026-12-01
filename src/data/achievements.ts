import type { Progress } from '../engine/progress';
import { LESSONS, UNITS } from './index';
import { KANA_LINES } from './kana';
import { STORIES } from './stories';
import { CURIOSITIES } from './curiosities';
import { KANJI_LINES } from './kanjiLine';

export interface Achievement {
  id: string;
  emoji: string;
  title: string;
  description: string;
  /** Avance hacia el logro: [actual, objetivo]. */
  progress: (p: Progress) => [number, number];
  done: (p: Progress) => boolean;
}

function goal(id: string, emoji: string, title: string, description: string, value: (p: Progress) => number, target: number): Achievement {
  return {
    id,
    emoji,
    title,
    description,
    progress: (p) => [Math.min(value(p), target), target],
    done: (p) => value(p) >= target,
  };
}

const conversationsDone = (p: Progress) => LESSONS.filter((l) => l.kind === 'conversation' && p.completed[l.id]).length;
const unitDone = (p: Progress, unitId: string) =>
  UNITS.find((u) => u.id === unitId)!.lessons.every((l) => p.completed[l.id]) ? 1 : 0;
const storiesDone = (p: Progress) => STORIES.filter((s) => p.completed[s.id]).length;
const kanaDone = (p: Progress, id: string) => (KANA_LINES.find((l) => l.id === id)!.lessons.every((l) => p.completed[l.id]) ? 1 : 0);
const kanjiDone = (p: Progress, i: number) => (KANJI_LINES[i].lessons.every((l) => p.completed[l.id]) ? 1 : 0);
const curiositiesDone = (p: Progress) => CURIOSITIES.filter((c) => p.completed[c.id]).length;
const unitsDone = (p: Progress) => UNITS.filter((u) => u.lessons.every((l) => p.completed[l.id])).length;

export const ACHIEVEMENTS: Achievement[] = [
  goal('primeros-pasos', '🌱', 'Primeros pasos', 'Completa tu primera lección.', (p) => p.counters.lessons, 1),
  goal('primera-charla', '💬', 'Primera charla', 'Completa tu primera conversación.', conversationsDone, 1),
  goal('racha-3', '🏮', 'Farol encendido', 'Consigue una racha de 3 días.', (p) => p.streak.best, 3),
  goal('racha-7', '🎎', 'Una semana entera', 'Consigue una racha de 7 días.', (p) => p.streak.best, 7),
  goal('racha-30', '🗻', 'Monte Fuji', 'Consigue una racha de 30 días.', (p) => p.streak.best, 30),
  goal('sin-fallos', '🎯', 'Sin fallos', 'Termina una lección sin ningún error.', (p) => p.counters.perfect, 1),
  goal('ninja', '🥷', 'Precisión ninja', 'Termina 10 lecciones sin errores.', (p) => p.counters.perfect, 10),
  goal('xp-100', '⭐', 'Cien puntos', 'Consigue 100 puntos.', (p) => p.xp, 100),
  goal('xp-500', '🌟', 'Quinientos', 'Consigue 500 puntos.', (p) => p.xp, 500),
  goal('sakura', '🌸', 'Flor de cerezo', 'Consigue 1500 puntos.', (p) => p.xp, 1500),
  goal('educado', '🙇', 'Muy educado/a', 'Completa la unidad de saludos.', (p) => unitDone(p, 'u1'), 1),
  goal('charlatan', '🗣️', 'Gran conversador/a', 'Completa 5 conversaciones distintas.', conversationsDone, 5),
  goal('hiragana', '🖌️', 'Pincel de hiragana', 'Completa la línea de hiragana.', (p) => kanaDone(p, 'hiragana'), 1),
  goal('katakana', '✒️', 'Pluma de katakana', 'Completa la línea de katakana.', (p) => kanaDone(p, 'katakana'), 1),
  goal('kanji', '📜', 'Rollo de kanji', 'Completa la línea de kanji del N5.', (p) => kanjiDone(p, 0), 1),
  goal('kanji-n4', '🏯', 'Maestro/a del pincel', 'Completa la línea de kanji del N4.', (p) => kanjiDone(p, 1), 1),
  goal('curioso', '🧭', 'Mente curiosa', 'Practica 5 curiosidades de Japón.', curiositiesDone, 5),
  goal('japonologo', '🗾', 'Experto/a en Japón', 'Practica todas las curiosidades de Japón.', curiositiesDone, CURIOSITIES.length),
  goal('primera-historia', '📖', 'Primera historia', 'Lee tu primera historia.', storiesDone, 1),
  goal('cuentacuentos', '📚', 'Biblioteca de Edo', 'Lee todas las historias.', storiesDone, STORIES.length),
  goal('guardian', '⛩️', 'Guardián del templo', 'Consigue un omamori superando el desafío de 10 seguidas.', (p) => p.counters.challenges, 1),
  goal('repaso', '🔁', 'Repaso constante', 'Haz 5 sesiones de práctica.', (p) => p.counters.practice, 5),
  goal('disciplina', '✅', 'Disciplina', 'Cumple tu objetivo diario 7 días.', (p) => p.counters.goalDays, 7),
  goal('madrugador', '🌅', 'Madrugador/a', 'Completa una lección entre las 5 y las 8 de la mañana.', (p) => p.counters.early, 1),
  goal('buho', '🦉', 'Búho nocturno', 'Completa una lección después de las 23:00.', (p) => p.counters.night, 1),
  goal('japon', '🎌', 'Listo/a para Japón', 'Completa todas las unidades.', unitsDone, UNITS.length),
];

export const achievementById = (id: string) => ACHIEVEMENTS.find((a) => a.id === id);
