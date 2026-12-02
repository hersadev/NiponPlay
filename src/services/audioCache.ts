/**
 * Audios grabados para usar sin conexión.
 *
 * Van en una caché propia, separada de la del service worker (que cambia de nombre en
 * cada versión y se borra al actualizar). Los nombres de los audios son hashes de su
 * contenido, así que un audio guardado nunca queda desfasado.
 */
import { allClipUrls } from './speech';

/** Debe coincidir con AUDIO_CACHE en src/sw-template.js. */
export const AUDIO_CACHE = 'niponplay-audio';

const supported = () => typeof caches !== 'undefined';

// Marca que usaban versiones anteriores: decía «descargados» aunque la caché se hubiera borrado.
try {
  localStorage.removeItem('niponplay:audio-offline');
} catch {
  /* sin almacenamiento */
}

const absolute = (url: string) => new URL(url, document.baseURI).href;

/**
 * Cuántos audios están guardados, o null si el navegador no tiene caché (http). Sin `only`,
 * los de todo el curso; con `only`, solo esos (los del kit de viaje, por ejemplo).
 */
export async function cachedClips(only?: string[]): Promise<{ saved: number; total: number } | null> {
  if (!supported()) return null;
  try {
    const urls = only ?? (await allClipUrls());
    const cache = await caches.open(AUDIO_CACHE);
    const keys = new Set((await cache.keys()).map((r) => r.url));
    return { saved: urls.filter((u) => keys.has(absolute(u))).length, total: urls.length };
  } catch {
    return null;
  }
}

/**
 * Descarga los audios que falten y los guarda en la caché. Devuelve cuántos fallaron
 * (sin conexión, por ejemplo), para no dar por buena una descarga incompleta.
 */
export async function downloadClips(onProgress: (done: number, total: number) => void, only?: string[]): Promise<{ failed: number }> {
  const wanted = only ?? (await allClipUrls());
  if (!supported()) return { failed: wanted.length };
  const cache = await caches.open(AUDIO_CACHE);
  const have = new Set((await cache.keys()).map((r) => r.url));
  const urls = wanted.filter((u) => !have.has(absolute(u)));
  const total = urls.length;
  let done = 0;
  let failed = 0;
  onProgress(0, total);
  const queue = [...urls];
  const worker = async () => {
    for (let u = queue.shift(); u; u = queue.shift()) {
      try {
        const res = await fetch(u, { cache: 'no-cache' });
        if (!res.ok) throw new Error(String(res.status));
        await cache.put(u, res);
      } catch {
        failed++;
      }
      onProgress(++done, total);
    }
  };
  await Promise.all(Array.from({ length: 6 }, worker));
  return { failed };
}
