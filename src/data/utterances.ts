import type { Line, Token, Voice } from '../types';
import { LESSONS, PHRASES, resolve } from './index';
import { jpText } from './line';
import { STORIES } from './stories';
import { CURIOSITIES } from './curiosities';

/** Texto que se pronuncia para una ficha suelta: las partículas は y へ suenan «wa» y «e». */
export function tokenSpeech(t: Token): string {
  if (t.jp === 'は' && t.ro === 'wa') return 'わ';
  if (t.jp === 'へ' && t.ro === 'e') return 'え';
  return t.jp;
}

/** Clave de un audio: voz + texto exacto que se pronuncia. */
export const audioKey = (voice: Voice, text: string) => `${voice}:${text}`;

export interface Utterance {
  key: string;
  voice: Voice;
  text: string;
  /** Lectura esperada en romaji, para comprobar que el motor lee bien. */
  romaji: string;
}

/** Frase de prueba de la voz (perfil y bienvenida). */
export const VOICE_SAMPLE = 'こんにちは。よろしくおねがいします。';

/** Todo lo que la app puede reproducir, con la voz que corresponde a cada personaje. */
export function collectUtterances(): Utterance[] {
  const out = new Map<string, Utterance>();
  const tokens = new Map<string, Token>();

  const addLine = (line: Line, voice: Voice) => {
    const text = jpText(line);
    const key = audioKey(voice, text);
    if (!out.has(key)) out.set(key, { key, voice, text, romaji: line.tokens.filter((t) => !t.punct).map((t) => t.ro).join('') });
    for (const t of line.tokens) if (!t.punct) tokens.set(tokenSpeech(t), t);
  };

  for (const p of Object.values(PHRASES)) addLine(p, 'f');
  for (const lesson of LESSONS) {
    for (const r of lesson.respond ?? []) {
      addLine(resolve(r.npc), 'm');
      [r.answer, ...r.wrong].forEach((x) => addLine(resolve(x), 'f'));
    }
    const c = lesson.conversation;
    if (c)
      for (const t of c.turns) {
        if ('npc' in t) addLine(resolve(t.npc), c.partner.voice ?? 'f');
        else [t.me.answer, ...t.me.wrong].forEach((x) => addLine(resolve(x), 'f'));
      }
  }
  for (const story of STORIES) {
    // Alex, el protagonista, se graba con las dos voces: se elige en el perfil.
    const voices = (who: string): Voice[] => (who === 'alex' ? ['f', 'm'] : [story.cast[who].voice]);
    for (const step of story.steps) {
      if (step.kind === 'line') for (const v of voices(step.who)) addLine(step.line, v);
      if (step.kind === 'choice')
        for (const o of step.options) {
          for (const v of voices('alex')) addLine(o.say, v);
          for (const v of voices(o.reply.who)) addLine(o.reply.line, v);
        }
    }
  }

  // Vocabulario de las curiosidades: cada palabra se oye sola.
  for (const c of CURIOSITIES) for (const w of c.words) addLine({ tokens: [{ jp: w.jp, ro: w.ro }], es: w.es }, 'f');

  for (const [text, t] of tokens) {
    const key = audioKey('f', text);
    if (!out.has(key)) out.set(key, { key, voice: 'f', text, romaji: t.ro });
  }
  const sampleKey = audioKey('f', VOICE_SAMPLE);
  out.set(sampleKey, { key: sampleKey, voice: 'f', text: VOICE_SAMPLE, romaji: 'konnichiwayoroshikuonegaishimasu' });
  return [...out.values()];
}
