import type { BuildOptions } from '../engine/lessonBuilder';
import { audioActive, micActive, type Settings } from '../engine/progress';
import { recognitionSupported } from './recognition';
import { hasJapaneseVoice } from './speech';

/** Qué tipos de ejercicio caben ahora, según los ajustes y lo que puede hacer el dispositivo. */
export function exerciseOptions(s: Settings): BuildOptions {
  return {
    audio: audioActive(s) && hasJapaneseVoice(),
    // El reconocimiento de voz de Chrome necesita conexión.
    speak: micActive(s) && recognitionSupported() && navigator.onLine,
    write: s.writing,
  };
}
