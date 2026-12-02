import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { applyChallengeWin, applySession, applyStats, audioActive, AUDIO_PAUSE_MINUTES, micActive, reconcileOnOpen, type PhraseStat, type Progress, type SessionResult, type SessionSummary } from '../engine/progress';
import { dayKey } from '../engine/dates';
import { configureFeedback } from '../services/feedback';
import { configureSpeech } from '../services/speech';
import { applyTheme, watchSystemTheme } from '../services/theme';
import { exportProgress, loadProgress, requestPersistence, saveProgress, watchOtherTabs } from '../services/storage';

export interface Notice {
  emoji: string;
  text: string;
}

interface Store {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  finishSession: (r: SessionResult) => SessionSummary;
  /** Descarga una copia del progreso y apunta la fecha (para el aviso de copia). */
  backupNow: () => void;
  /** Guarda lo practicado en una sesión sin terminar, para que llegue al repaso. */
  recordStats: (phrases: Record<string, PhraseStat>) => void;
  notice: Notice | null;
  dismissNotice: () => void;
  /** Voz activada y no en pausa. */
  audioOn: boolean;
  /** «No puedo escuchar ahora»: silencia el audio durante un rato. */
  pauseAudio: () => void;
  resumeAudio: () => void;
  /** Ejercicios de hablar activados y no en pausa. */
  micOn: boolean;
  /** «No puedo hablar ahora»: sin ejercicios de hablar durante un rato. */
  pauseMic: () => void;
  resumeMic: () => void;
  /** Desafío superado: suma un omamori y devuelve los logros nuevos. */
  winChallenge: () => string[];
  /** Empieza el desafío: gasta el intento de hoy (si se falla o se abandona, hasta mañana). */
  startChallenge: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(() => reconcileOnOpen(loadProgress()));
  const [progress, setProgress] = useState<Progress>(boot.progress);
  const ref = useRef(progress);
  const [notice, setNotice] = useState<Notice | null>(() => {
    if (boot.usedFreezes) return { emoji: '⛩️', text: `Tu omamori ha protegido la racha (${boot.usedFreezes} día${boot.usedFreezes > 1 ? 's' : ''} sin practicar).` };
    if (boot.lost > 1) return { emoji: '🥲', text: `Has perdido tu racha de ${boot.lost} días. ¡Empieza una nueva hoy!` };
    return null;
  });

  // Progreso que acaba de llegar de otra pestaña: ya está guardado, no se vuelve a escribir.
  const external = useRef<Progress | null>(null);
  useEffect(() => {
    ref.current = progress;
    if (progress !== external.current) saveProgress(progress);
  }, [progress]);

  // Con la app abierta en dos pestañas, cada una adopta lo que guarda la otra; si no, la
  // última en guardar borraría lo que hizo la primera.
  useEffect(
    () =>
      watchOtherTabs((p) => {
        external.current = p;
        ref.current = p;
        setProgress(p);
      }),
    [],
  );

  // Reloj para que la pausa de audio termine sola aunque la app siga abierta.
  const [now, setNow] = useState(() => Date.now());
  const audioOn = audioActive(progress.settings, now);
  const micOn = micActive(progress.settings, now);
  useEffect(() => {
    const waits = [progress.settings.audioPausedUntil, progress.settings.micPausedUntil].map((t) => t - Date.now()).filter((w) => w > 0);
    if (!waits.length) return;
    const t = setTimeout(() => setNow(Date.now()), Math.min(...waits) + 500);
    return () => clearTimeout(t);
  }, [progress.settings.audioPausedUntil, progress.settings.micPausedUntil, now]);

  useEffect(() => {
    configureSpeech({ enabled: audioOn, rate: progress.settings.rate, recorded: progress.settings.recordedVoices });
    configureFeedback({ sfx: progress.settings.sfx, vibrate: progress.settings.vibrate });
  }, [progress.settings, audioOn]);

  const theme = progress.settings.theme;
  useEffect(() => {
    applyTheme(theme);
    return theme === 'auto' ? watchSystemTheme(() => applyTheme('auto')) : undefined;
  }, [theme]);

  // El almacenamiento persistente se pide cuando ya hay algo que perder, no en la primera
  // visita: en Firefox sale un aviso de permisos y sería lo primero que se viera.
  const hasProgress = Object.keys(progress.completed).length > 0;
  useEffect(() => {
    if (hasProgress) void requestPersistence();
  }, [hasProgress]);

  useEffect(() => {
    // Si la app se queda abierta de un día para otro, la racha se revisa al volver.
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      setNow(Date.now());
      const r = reconcileOnOpen(ref.current);
      if (r.progress !== ref.current) setProgress(r.progress);
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, []);

  const update = useCallback((fn: (p: Progress) => Progress) => setProgress((p) => fn(p)), []);

  const finishSession = useCallback((r: SessionResult) => {
    const { progress: next, summary } = applySession(ref.current, r);
    ref.current = next;
    setProgress(next);
    return summary;
  }, []);

  const backupNow = useCallback(() => {
    const next = { ...ref.current, lastBackupAt: new Date().toISOString() };
    // Solo cuenta como copia si se ha guardado: cerrar el menú de compartir no la cuenta.
    void exportProgress(next).then((saved) => {
      if (!saved) return;
      ref.current = { ...ref.current, lastBackupAt: next.lastBackupAt };
      setProgress(ref.current);
    });
  }, []);

  const recordStats = useCallback((phrases: Record<string, PhraseStat>) => {
    const next = applyStats(ref.current, phrases);
    if (next === ref.current) return;
    ref.current = next;
    setProgress(next);
    // Se guarda ya: puede llamarse justo antes de cerrar la app.
    saveProgress(next);
  }, []);

  const winChallenge = useCallback(() => {
    const r = applyChallengeWin(ref.current);
    ref.current = r.progress;
    setProgress(r.progress);
    return r.newAchievements;
  }, []);

  const startChallenge = useCallback(() => {
    setProgress((p) => ({ ...p, challengeFailedOn: dayKey() }));
  }, []);

  const pauseAudio = useCallback(() => {
    const until = Date.now() + AUDIO_PAUSE_MINUTES * 60_000;
    window.speechSynthesis?.cancel();
    setNow(Date.now());
    setProgress((p) => ({ ...p, settings: { ...p.settings, audioPausedUntil: until } }));
  }, []);
  const resumeAudio = useCallback(() => {
    setNow(Date.now());
    setProgress((p) => ({ ...p, settings: { ...p.settings, audioPausedUntil: 0, voice: true } }));
  }, []);
  const pauseMic = useCallback(() => {
    const until = Date.now() + AUDIO_PAUSE_MINUTES * 60_000;
    setNow(Date.now());
    setProgress((p) => ({ ...p, settings: { ...p.settings, micPausedUntil: until } }));
  }, []);
  const resumeMic = useCallback(() => {
    setNow(Date.now());
    setProgress((p) => ({ ...p, settings: { ...p.settings, micPausedUntil: 0, speaking: true } }));
  }, []);

  const value = useMemo(
    () => ({ progress, update, finishSession, recordStats, backupNow, notice, dismissNotice: () => setNotice(null), audioOn, pauseAudio, resumeAudio, micOn, pauseMic, resumeMic, winChallenge, startChallenge }),
    [progress, update, finishSession, recordStats, backupNow, notice, audioOn, pauseAudio, resumeAudio, micOn, pauseMic, resumeMic, winChallenge, startChallenge],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore fuera de StoreProvider');
  return s;
}
