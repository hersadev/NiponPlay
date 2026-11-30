/** Efectos de sonido sintetizados (sin ficheros de audio) y vibración. */
let ctx: AudioContext | null = null;
let sfxOn = true;
let vibrateOn = true;

export function configureFeedback(opts: { sfx: boolean; vibrate: boolean }) {
  sfxOn = opts.sfx;
  vibrateOn = opts.vibrate;
}

function audio(): AudioContext | null {
  if (!sfxOn) return null;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(freq: number, start: number, duration: number, type: OscillatorType = 'sine', volume = 0.18) {
  const a = audio();
  if (!a) return;
  const osc = a.createOscillator();
  const gain = a.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = a.currentTime + start;
  gain.gain.setValueAtTime(0, t0);
  gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  osc.connect(gain).connect(a.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.02);
}

export const sfx = {
  tap: () => tone(660, 0, 0.06, 'triangle', 0.08),
  correct: () => {
    tone(784, 0, 0.12);
    tone(1175, 0.09, 0.22);
  },
  wrong: () => {
    tone(220, 0, 0.18, 'square', 0.07);
    tone(185, 0.12, 0.25, 'square', 0.07);
    if (vibrateOn) navigator.vibrate?.(120);
  },
  complete: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'triangle', 0.14)),
  achievement: () => [880, 1109, 1319, 1760].forEach((f, i) => tone(f, i * 0.08, 0.35, 'sine', 0.12)),
};
