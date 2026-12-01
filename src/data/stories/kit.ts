import type { Line, StoryCharacter, StoryStep } from '../../types';
import { L } from '../line';

/*
 * Piezas para escribir las historias: narración (n), lo que dice alguien (s), pregunta de
 * comprensión (q, la primera opción es la correcta) y decisión (c).
 */

export const n = (src: string, es: string): StoryStep => ({ kind: 'line', who: 'narrador', line: L(src, es) });
export const s = (who: string, src: string, es: string): StoryStep => ({ kind: 'line', who, line: L(src, es) });
export const q = (prompt: string, ...options: string[]): StoryStep => ({ kind: 'question', prompt, options });
export const c = (prompt: string, ...opts: [Line, string, Line][]): StoryStep => ({
  kind: 'choice',
  prompt,
  options: opts.map(([say, who, reply]) => ({ say, reply: { who, line: reply } })),
});

export const NARRADOR: StoryCharacter = { name: 'Narración', avatar: '📜', voice: 'm' };
export const ALEX: StoryCharacter = { name: 'Alex (tú)', avatar: '🧑‍🎓', voice: 'f' };
