import type { Token, Voice } from '../types';

/*
 * Lo poco que la voz necesita saber del texto. Va aparte de utterances.ts (que recorre todo
 * el contenido para generar los audios) para no arrastrar las historias al arranque de la app.
 */

/** Texto que se pronuncia para una ficha suelta: las partículas は y へ suenan «wa» y «e». */
export function tokenSpeech(t: Token): string {
  if (t.jp === 'は' && t.ro === 'wa') return 'わ';
  if (t.jp === 'へ' && t.ro === 'e') return 'え';
  return t.jp;
}

/** Clave de un audio: voz + texto exacto que se pronuncia. */
export const audioKey = (voice: Voice, text: string) => `${voice}:${text}`;

/** Frase de prueba de la voz (perfil y bienvenida). */
export const VOICE_SAMPLE = 'こんにちは。よろしくおねがいします。';
