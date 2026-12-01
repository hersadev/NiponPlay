import type { Lesson, Line, LineRef, Phrase, Unit } from '../types';
import { u1 } from './units/u1';
import { u2 } from './units/u2';
import { u3 } from './units/u3';
import { u4 } from './units/u4';
import { u5 } from './units/u5';
import { u6 } from './units/u6';
import { u7 } from './units/u7';
import { u8 } from './units/u8';
import { u9 } from './units/u9';
import { u10 } from './units/u10';
import { u11 } from './units/u11';
import { u12 } from './units/u12';
import { u13 } from './units/u13';
import { u14 } from './units/u14';
import { u15 } from './units/u15';
import { u16 } from './units/u16';
import { u17 } from './units/u17';
import { u18 } from './units/u18';
import { u19 } from './units/u19';

export const UNITS: Unit[] = [u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12, u13, u14, u15, u16, u17, u18, u19];

/** Cada unidad es una línea de metro con su letra (A, B, C…). */
const LINE_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const lineLetter = (unitIdx: number) => LINE_LETTERS[unitIdx];

export const PHRASES: Record<string, Phrase> = {};
export const PHRASE_UNIT: Record<string, string> = {};
for (const unit of UNITS)
  for (const p of unit.phrases) {
    PHRASES[p.id] = p;
    PHRASE_UNIT[p.id] = unit.id;
  }

/** Todas las lecciones en el orden del camino. */
export const LESSONS: Lesson[] = UNITS.flatMap((u) => u.lessons);
export const LESSON_UNIT: Record<string, Unit> = {};
for (const unit of UNITS) for (const l of unit.lessons) LESSON_UNIT[l.id] = unit;

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonIndex = (id: string) => LESSONS.findIndex((l) => l.id === id);

export function resolve(ref: LineRef): Line {
  if (typeof ref !== 'string') return ref;
  const p = PHRASES[ref];
  if (!p) throw new Error(`Frase desconocida: ${ref}`);
  return p;
}

/** Ids de frases presentadas en las lecciones anteriores a `lessonId`. */
export function phrasesBefore(lessonId: string): string[] {
  const out: string[] = [];
  for (const l of LESSONS) {
    if (l.id === lessonId) break;
    out.push(...(l.phrases ?? []));
  }
  return out;
}

/** Ids de frases presentadas en las lecciones completadas. */
export function learnedPhrases(completed: Record<string, unknown>): string[] {
  return LESSONS.filter((l) => completed[l.id]).flatMap((l) => l.phrases ?? []);
}
