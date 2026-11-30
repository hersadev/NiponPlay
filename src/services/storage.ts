import { migrate, type Progress } from '../engine/progress';

const KEY = 'niponplay:v1';

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    return migrate(raw ? JSON.parse(raw) : null);
  } catch {
    return migrate(null);
  }
}

export function saveProgress(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    // Almacenamiento lleno o bloqueado: el progreso sigue en memoria.
  }
}

/** Pide al navegador que no borre los datos aunque falte espacio. */
export async function requestPersistence() {
  try {
    await navigator.storage?.persist?.();
  } catch {
    /* no disponible */
  }
}

export function exportProgress(p: Progress) {
  const blob = new Blob([JSON.stringify(p, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `niponplay-progreso-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function importProgress(file: File): Promise<Progress> {
  const data = JSON.parse(await file.text());
  if (!data || data.version !== 1 || typeof data.xp !== 'number') throw new Error('El archivo no es una copia de NiponPlay.');
  return migrate(data);
}
