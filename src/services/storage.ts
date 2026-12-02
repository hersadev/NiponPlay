import { migrate, type Progress } from '../engine/progress';

const KEY = 'niponplay:v1';

/**
 * Avisa cuando otra pestaña de la app guarda el progreso, con el progreso que ha guardado.
 * (El evento `storage` solo llega a las demás pestañas, nunca a la que escribe.)
 */
export function watchOtherTabs(onChange: (p: Progress) => void): () => void {
  const on = (e: StorageEvent) => {
    // key null: se ha borrado todo el almacenamiento.
    if (e.storageArea === localStorage && (e.key === KEY || e.key === null)) onChange(loadProgress());
  };
  window.addEventListener('storage', on);
  return () => window.removeEventListener('storage', on);
}

/**
 * Lee una preferencia pequeña. Si el navegador bloquea el almacenamiento (cookies
 * bloqueadas, algunos navegadores dentro de apps), localStorage lanza un error:
 * se trata como si no hubiera nada guardado.
 */
export function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Guarda una preferencia pequeña; si no se puede, solo dura mientras la app siga abierta. */
export function writeLocal(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* almacenamiento lleno o bloqueado */
  }
}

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

/** Si el navegador ya se ha comprometido a no borrar los datos de la app. */
export async function isPersisted(): Promise<boolean> {
  try {
    return (await navigator.storage?.persisted?.()) ?? false;
  } catch {
    return false;
  }
}

/**
 * Pide al navegador que no borre los datos aunque falte espacio. Solo se pide si aún no
 * lo ha concedido: Firefox lo pregunta con un aviso, y no hay que repetirlo en cada arranque.
 */
export async function requestPersistence(): Promise<boolean> {
  try {
    if (await isPersisted()) return true;
    return (await navigator.storage?.persist?.()) ?? false;
  } catch {
    return false;
  }
}

/**
 * Guarda una copia del progreso. En el móvil abre el menú de compartir (Drive, correo, WhatsApp,
 * Archivos…), que es más cómodo que buscar luego la descarga; en el ordenador, o si el navegador
 * no sabe compartir archivos, la descarga. Devuelve false si se cancela el menú de compartir.
 */
export async function exportProgress(p: Progress): Promise<boolean> {
  const json = JSON.stringify(p, null, 2);
  const name = `niponplay-progreso-${new Date().toISOString().slice(0, 10)}`;
  // Chrome solo comparte unas extensiones concretas y .json no está: va como .txt (mismo
  // contenido; «Importar copia» admite las dos).
  const file = new File([json], `${name}.txt`, { type: 'text/plain' });
  const touch = window.matchMedia?.('(pointer: coarse)').matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Copia de NiponPlay' });
      return true;
    } catch (e) {
      if ((e as Error).name === 'AbortError') return false;
      // Cualquier otro fallo (permiso, archivo rechazado): se descarga como siempre.
    }
  }
  const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isCount = (v: unknown) => typeof v === 'number' && Number.isFinite(v) && v >= 0;
const isDay = (v: unknown) => v === null || v === undefined || (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v));
const optional = (v: unknown, check: (v: unknown) => boolean) => v === undefined || check(v);

/** Comprueba la forma de una copia antes de sustituir el progreso con ella. */
function isBackup(d: unknown): boolean {
  if (!isObject(d) || d.version !== 1 || !isCount(d.xp)) return false;
  if (!optional(d.dailyGoal, isCount) || !optional(d.onboarded, (v) => typeof v === 'boolean')) return false;
  if (!optional(d.name, (v) => typeof v === 'string') || !optional(d.askedName, (v) => typeof v === 'boolean')) return false;
  if (!optional(d.completed, (c) => isObject(c) && Object.values(c).every((r) => isObject(r) && isCount(r.times) && isCount(r.best)))) return false;
  if (!optional(d.stats, (s) => isObject(s) && Object.values(s).every((r) => isObject(r) && isCount(r.seen) && isCount(r.wrong) && optional(r.box, isCount) && isDay(r.due) && isDay(r.last)))) return false;
  if (!optional(d.dayXp, (x) => isObject(x) && Object.values(x).every(isCount))) return false;
  if (!optional(d.achievements, isObject) || !optional(d.counters, isObject) || !optional(d.settings, isObject)) return false;
  if (!optional(d.streak, (s) => isObject(s) && isCount(s.current) && isCount(s.best) && isCount(s.freezes) && isDay(s.lastDay))) return false;
  if (!optional(d.lastBackupAt, (v) => v === null || (typeof v === 'string' && !Number.isNaN(new Date(v).getTime())))) return false;
  return isDay(d.challengeFailedOn) && isDay(d.challengeWonOn);
}

export async function importProgress(file: File): Promise<Progress> {
  let data: unknown;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw new Error('El archivo no es una copia de NiponPlay.');
  }
  if (!isBackup(data)) throw new Error('El archivo no es una copia de NiponPlay o está dañado.');
  const p = migrate(data);
  // La pausa de audio es de este momento y este móvil, no de la copia.
  return { ...p, onboarded: true, settings: { ...p.settings, audioPausedUntil: 0 } };
}
