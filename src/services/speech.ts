/**
 * Voz japonesa con la síntesis de voz del propio sistema (Web Speech API).
 * En Android usa el motor de Google: no hace falta subir audios ni conexión
 * una vez instalada la voz japonesa en el teléfono.
 */
import { useEffect, useState } from 'react';
import type { Line, Token } from '../types';
import { jpText } from '../data/line';

const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
let voice: SpeechSynthesisVoice | null = null;
const listeners = new Set<() => void>();

function pickVoice() {
  if (!supported) return;
  const voices = window.speechSynthesis.getVoices();
  const ja = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
  // Preferimos voces locales (funcionan sin conexión) y las de Google.
  voice =
    ja.find((v) => v.localService && /google/i.test(v.name)) ??
    ja.find((v) => v.localService) ??
    ja.find((v) => /google/i.test(v.name)) ??
    ja[0] ??
    null;
  listeners.forEach((l) => l());
}

if (supported) {
  pickVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

export const speechSupported = () => supported;
export const hasJapaneseVoice = () => voice !== null;

export function useJapaneseVoice(): boolean {
  const [ok, setOk] = useState(hasJapaneseVoice());
  useEffect(() => {
    const l = () => setOk(hasJapaneseVoice());
    listeners.add(l);
    pickVoice();
    return () => {
      listeners.delete(l);
    };
  }, []);
  return ok;
}

let rate = 0.85;
let enabled = true;
export function configureSpeech(opts: { enabled: boolean; rate: number }) {
  enabled = opts.enabled;
  rate = opts.rate;
}

export function speakText(text: string, opts: { slow?: boolean; force?: boolean } = {}) {
  if (!supported || (!enabled && !opts.force)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  if (voice) u.voice = voice;
  u.rate = opts.slow ? Math.max(0.4, rate * 0.6) : rate;
  synth.speak(u);
}

export const speakLine = (line: Line, opts?: { slow?: boolean; force?: boolean }) => speakText(jpText(line), opts);

/** Una ficha suelta: las partículas は y へ se leen «wa» y «e». */
export function speakToken(t: Token) {
  if (t.punct) return;
  const text = t.jp === 'は' && t.ro === 'wa' ? 'わ' : t.jp === 'へ' && t.ro === 'e' ? 'え' : t.jp;
  speakText(text);
}
