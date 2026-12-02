/**
 * Voz japonesa.
 *
 * - Por defecto, la síntesis de voz del propio móvil (Web Speech API).
 * - Opcional (ajuste «Voces grabadas»): audios generados de antemano con VOICEVOX
 *   (public/audio, ver scripts/audio.ts). Se descargan con fetch —para que el service
 *   worker los guarde enteros— y se reproducen a la velocidad elegida sin cambiar el tono.
 *   Si a una frase le faltase el audio, se usa la voz del sistema.
 */
import { useEffect, useState } from 'react';
import { jpText } from '../data/line';
import { audioKey, tokenSpeech } from '../data/speechText';
import type { Line, Token, Voice } from '../types';

/**
 * Índice de audios grabados (texto → fichero). Pesa casi 90 KB, así que no va en el
 * arranque: se descarga al activar las voces grabadas o al mirar sus ajustes.
 */
let CLIPS: Record<string, string> = {};
let clipsLoading: Promise<void> | null = null;
export function loadClips(): Promise<void> {
  clipsLoading ??= import('../data/audio-manifest.json').then(
    (m) => {
      CLIPS = m.default as Record<string, string>;
      listeners.forEach((l) => l());
    },
    (e) => {
      clipsLoading = null; // sin conexión: se reintenta la próxima vez
      throw e;
    },
  );
  return clipsLoading;
}
/** Hay audios grabados (ya cargado su índice). */
export const clipsAvailable = () => Object.keys(CLIPS).length > 0;
export const clipUrl = (file: string) => `audio/${file}.mp3`;
/** Audios grabados de unas líneas (los que existan), con la voz indicada. */
export async function clipUrlsFor(lines: Line[], voice: Voice = 'f'): Promise<string[]> {
  await loadClips();
  return [...new Set(lines.map((l) => CLIPS[audioKey(voice, jpText(l))]).filter(Boolean))].map(clipUrl);
}
export async function allClipUrls(): Promise<string[]> {
  await loadClips();
  return [...new Set(Object.values(CLIPS))].map(clipUrl);
}

// ---------- Ajustes ----------
let enabled = true;
/** Usar los audios grabados en lugar de la voz del sistema. */
let recorded = false;
/** Velocidad normal (1 = natural). La lenta es bastante más pausada. */
let speed = 1;
export function configureSpeech(opts: { enabled: boolean; rate: number; recorded: boolean }) {
  enabled = opts.enabled;
  speed = opts.rate;
  recorded = opts.recorded;
  if (recorded) void loadClips().catch(() => {});
  if (!enabled) stop();
}

// ---------- Audios grabados ----------
let current: HTMLAudioElement | null = null;
/** Archivo que suena ahora: su blob no se libera aunque sea el más antiguo. */
let currentFile: string | null = null;

/**
 * Audios descargados, del menos al más usado (el orden de inserción del Map). Se guardan
 * los últimos MAX_BLOBS (~8 KB cada uno) y se liberan los demás, para que una sesión larga
 * con voces grabadas no acabe reteniendo en memoria todos los audios de la app.
 */
const MAX_BLOBS = 60;
const blobs = new Map<string, Promise<string>>();

function evictOld() {
  for (const [file, p] of blobs) {
    if (blobs.size <= MAX_BLOBS) return;
    if (file === currentFile) continue;
    blobs.delete(file);
    void p.then(URL.revokeObjectURL, () => {});
  }
}

function blobUrl(file: string): Promise<string> {
  let p = blobs.get(file);
  if (p) {
    // Recién usado: pasa al final de la cola.
    blobs.delete(file);
  } else {
    p = fetch(clipUrl(file))
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      })
      .then((b) => URL.createObjectURL(b));
    const failed = p;
    p.catch(() => blobs.get(file) === failed && blobs.delete(file));
  }
  blobs.set(file, p);
  evictOld();
  return p;
}

/** Descarga un audio por adelantado para que suene sin espera. */
export function preload(line: Line, voice: Voice = 'f') {
  if (!recorded) return;
  const file = CLIPS[audioKey(voice, jpText(line))];
  if (file) void blobUrl(file).catch(() => {});
}

let playId = 0;
/**
 * Reproduce un audio grabado. Devuelve null si no existe; si no, una promesa que se
 * cumple al terminar (y nunca si otro audio lo interrumpe).
 */
function playClip(text: string, voice: Voice, slow: boolean): Promise<void> | null {
  const file = CLIPS[audioKey(voice, text)] ?? CLIPS[audioKey('f', text)];
  if (!file) return null;
  stop();
  const id = ++playId;
  return new Promise<void>((resolve) => {
    blobUrl(file)
      .then((url) => {
        if (id !== playId) return; // se pidió otro audio mientras se descargaba
        const a = new Audio(url);
        const rate = slow ? Math.max(0.5, speed * 0.65) : speed;
        a.preservesPitch = true;
        a.defaultPlaybackRate = rate;
        a.playbackRate = rate;
        a.onended = () => {
          if (id === playId) resolve();
        };
        current = a;
        currentFile = file;
        return a.play();
      })
      .catch(() => {
        if (id === playId) void speakWithSystem(text, slow).then(resolve);
      });
  });
}

// Lo que está sonando ahora: se cumple al acabar o al interrumpirse.
let quiet: Promise<void> = Promise.resolve();
let release = () => {};
function track(p: Promise<void>): Promise<void> {
  quiet = new Promise((r) => {
    release = r;
    void p.then(r);
  });
  return p;
}

export function stop() {
  playId++;
  release();
  current?.pause();
  current = null;
  currentFile = null;
  if (supported) window.speechSynthesis.cancel();
}

// ---------- Voz del sistema (reserva) ----------
const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
let systemVoice: SpeechSynthesisVoice | null = null;
const listeners = new Set<() => void>();

function pickVoice() {
  if (!supported) return;
  const ja = window.speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'));
  // Google (Android/Chrome), luego las voces japonesas estándar del sistema, luego cualquiera.
  systemVoice =
    ja.find((v) => /google/i.test(v.name)) ??
    ja.find((v) => /kyoko|otoya|o-ren|hattori|haruka|ayumi|ichiro|nanami|keita/i.test(v.name)) ??
    ja.find((v) => v.localService) ??
    ja[0] ??
    null;
  listeners.forEach((l) => l());
}
if (supported) {
  pickVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', pickVoice);
}

const SMALL_KANA = /[ぁぃぅぇぉゃゅょゎァィゥェォャュョヮ]/;
const KANJI = /[一-鿿々]/;
const PAUSE = /[、。，．？！?!…]/;
/**
 * Lo mínimo que tarda la voz en decir un texto, a velocidad 1. Se cuenta por moras
 * (cada kana, salvo las pequeñas que se funden con la anterior; un kanji, unas dos) a
 * ~125 ms cada una, más las pausas de la puntuación.
 */
function minSpeechMs(text: string): number {
  let ms = 0;
  for (const ch of text) {
    if (SMALL_KANA.test(ch)) continue;
    if (KANJI.test(ch)) ms += 250;
    else if (PAUSE.test(ch)) ms += 220;
    else if (ch.trim()) ms += 125;
  }
  return ms;
}

function speakWithSystem(text: string, slow: boolean): Promise<void> {
  if (!supported) return Promise.resolve();
  const synth = window.speechSynthesis;
  synth.cancel();
  const id = playId;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  if (systemVoice) u.voice = systemVoice;
  u.rate = slow ? Math.min(0.6, 0.5 * speed) : 0.9 * speed;
  // Algunos navegadores (Safari en iOS, Chrome en Android) lanzan «end» —y apagan
  // «speaking»— antes de acabar la frase. Para encadenar voces sin que se pisen, no se da
  // por terminada hasta que el sintetizador calla y ha pasado al menos lo que se tarda en
  // decirla, contado desde que empieza a sonar de verdad (el móvil tarda en arrancar).
  const minMs = minSpeechMs(text) / u.rate;
  return new Promise((resolve) => {
    let startedAt = 0;
    let endedAt = 0;
    const finish = () => {
      if (id !== playId) return;
      endedAt ||= Date.now();
      // Tope por si algún navegador deja «speaking» encendido para siempre.
      const stillTalking = synth.speaking && Date.now() - endedAt < 4000;
      if (stillTalking || Date.now() - startedAt < minMs) {
        setTimeout(finish, 120);
        return;
      }
      resolve();
    };
    u.onstart = () => {
      if (id === playId) startedAt = Date.now();
    };
    u.onend = finish;
    u.onerror = finish;
    // Chrome en Android a veces ignora un speak() justo después de cancel().
    setTimeout(() => {
      if (id !== playId) return;
      // Si «start» no llega, se cuenta desde aquí más lo que suele tardar en arrancar.
      startedAt = Date.now() + 300;
      synth.speak(u);
    }, 60);
  });
}

export const speechSupported = () => supported || (recorded && clipsAvailable());
export const hasSystemVoice = () => systemVoice !== null;
export const hasJapaneseVoice = () => (recorded && clipsAvailable()) || systemVoice !== null;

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

// ---------- API ----------
export interface SpeakOptions {
  slow?: boolean;
  /** Suena aunque el audio esté en pausa (botón «Probar la voz»). */
  force?: boolean;
  voice?: Voice;
  /** Usa el audio grabado si lo hay, aunque el ajuste «Voces grabadas» esté apagado (kit de viaje). */
  recorded?: boolean;
}

/** Pronuncia un texto. La promesa se cumple al terminar (no si se interrumpe o el audio está en pausa). */
export function speakText(text: string, opts: SpeakOptions = {}): Promise<void> {
  if (!enabled && !opts.force) return new Promise(() => {});
  const clip = recorded || opts.recorded ? playClip(text, opts.voice ?? 'f', !!opts.slow) : null;
  if (clip) return track(clip);
  stop();
  return track(speakWithSystem(text, !!opts.slow));
}

/**
 * Espera a que no suene nada (si mientras tanto empieza otra frase, también a esa).
 * Con tope, por si algún navegador nunca avisa de que ha terminado.
 */
export function whenQuiet(maxMs = 8000): Promise<void> {
  const wait = async () => {
    let q: Promise<void>;
    do {
      q = quiet;
      await q;
    } while (q !== quiet);
  };
  return Promise.race([wait(), new Promise<void>((r) => setTimeout(r, maxMs))]);
}

export const speakLine = (line: Line, opts?: SpeakOptions) => speakText(jpText(line), opts);

/** Silencio entre dos frases encadenadas; no se cumple si mientras tanto suena otra cosa. */
export function pause(ms: number): Promise<void> {
  const id = playId;
  return new Promise((resolve) => setTimeout(() => id === playId && resolve(), ms));
}

/** Una ficha suelta (al tocarla en los ejercicios o en las historias). */
export function speakToken(t: Token) {
  if (t.punct) return;
  void speakText(tokenSpeech(t));
}
