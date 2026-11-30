import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { applySession, reconcileOnOpen, type Progress, type SessionResult, type SessionSummary } from '../engine/progress';
import { configureFeedback } from '../services/feedback';
import { configureSpeech } from '../services/speech';
import { loadProgress, requestPersistence, saveProgress } from '../services/storage';

export interface Notice {
  emoji: string;
  text: string;
}

interface Store {
  progress: Progress;
  update: (fn: (p: Progress) => Progress) => void;
  finishSession: (r: SessionResult) => SessionSummary;
  notice: Notice | null;
  dismissNotice: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [boot] = useState(() => reconcileOnOpen(loadProgress()));
  const [progress, setProgress] = useState<Progress>(boot.progress);
  const ref = useRef(progress);
  const [notice, setNotice] = useState<Notice | null>(() => {
    if (boot.usedFreezes) return { emoji: '🛡️', text: `Un protector ha salvado tu racha (${boot.usedFreezes} día${boot.usedFreezes > 1 ? 's' : ''} sin practicar).` };
    if (boot.lost > 1) return { emoji: '🥲', text: `Has perdido tu racha de ${boot.lost} días. ¡Empieza una nueva hoy!` };
    return null;
  });

  useEffect(() => {
    ref.current = progress;
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    configureSpeech({ enabled: progress.settings.voice, rate: progress.settings.rate });
    configureFeedback({ sfx: progress.settings.sfx, vibrate: progress.settings.vibrate });
  }, [progress.settings]);

  useEffect(() => {
    void requestPersistence();
    // Si la app se queda abierta de un día para otro, la racha se revisa al volver.
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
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

  const value = useMemo(
    () => ({ progress, update, finishSession, notice, dismissNotice: () => setNotice(null) }),
    [progress, update, finishSession, notice],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore fuera de StoreProvider');
  return s;
}
