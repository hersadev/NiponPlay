/**
 * Reconocimiento de voz en japonés (Web Speech API), para los ejercicios de hablar.
 * En Chrome (Android y escritorio) funciona con conexión: el audio se procesa en
 * los servidores del navegador. Firefox no lo tiene.
 */
import { stop as stopSpeaking } from './speech';

interface Alternative {
  transcript: string;
}
interface RecognitionEvent {
  results: ArrayLike<ArrayLike<Alternative>>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}
type RecognitionCtor = new () => Recognition;

const Ctor: RecognitionCtor | undefined =
  typeof window === 'undefined'
    ? undefined
    : ((window as unknown as { SpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition);

export const recognitionSupported = () => !!Ctor;

/** Error del reconocimiento: `code` es el de la API (no-speech, not-allowed, network…). */
export class RecognitionError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

/** Mensaje para cada error, en español. */
export function recognitionMessage(code: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'No hay permiso para usar el micrófono. Actívalo en los ajustes del navegador.';
    case 'network':
      return 'El reconocimiento de voz necesita conexión a internet.';
    case 'audio-capture':
      return 'No se encuentra ningún micrófono.';
    case 'no-speech':
      return 'No te he oído. Toca el micrófono y habla cerca del móvil.';
    default:
      return 'No se ha podido escuchar. Inténtalo otra vez.';
  }
}

/**
 * Escucha una frase. La promesa da las transcripciones posibles (la más probable
 * primero) o falla con un RecognitionError.
 */
export function recognize(): { result: Promise<string[]>; abort: () => void } {
  if (!Ctor) return { result: Promise.reject(new RecognitionError('not-supported')), abort: () => {} };
  stopSpeaking();
  const rec = new Ctor();
  rec.lang = 'ja-JP';
  rec.interimResults = false;
  rec.maxAlternatives = 5;
  rec.continuous = false;
  const result = new Promise<string[]>((resolve, reject) => {
    let heard: string[] | null = null;
    rec.onresult = (e) => {
      const first = e.results[0];
      heard = first ? Array.from(first, (a) => a.transcript) : [];
    };
    rec.onerror = (e) => reject(new RecognitionError(e.error));
    rec.onend = () => (heard?.length ? resolve(heard) : reject(new RecognitionError('no-speech')));
  });
  try {
    rec.start();
  } catch {
    return { result: Promise.reject(new RecognitionError('busy')), abort: () => {} };
  }
  return { result, abort: () => rec.abort() };
}
