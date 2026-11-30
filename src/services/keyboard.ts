import { useEffect, useRef } from 'react';

/**
 * Atajos de teclado para jugar en ordenador. El manejador siempre ve el estado
 * más reciente; se ignoran las teclas con modificadores y las escritas en campos.
 */
export function useKeys(handler: (e: KeyboardEvent) => void) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      ref.current(e);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}

/** Pulsa el botón n-ésimo (desde 0) que encaje con el selector, si está activo. */
export function pressNth(selector: string, n: number): boolean {
  const el = document.querySelectorAll<HTMLButtonElement>(selector)[n];
  if (!el || el.disabled) return false;
  el.click();
  return true;
}

/** Número de la tecla pulsada (1–9 → 0–8), o -1. */
export const digitOf = (e: KeyboardEvent) => (/^[1-9]$/.test(e.key) ? Number(e.key) - 1 : -1);
