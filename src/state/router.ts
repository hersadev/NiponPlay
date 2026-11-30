import { useEffect, useState } from 'react';

/** Rutas con hash (#/leccion/u1-l1): funcionan en cualquier hosting estático y con el botón atrás. */
export function useRoute(): string[] {
  const read = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  const [parts, setParts] = useState(read);
  useEffect(() => {
    const on = () => {
      setParts(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return parts;
}

/** Se ha navegado dentro de la app (hay una entrada propia a la que volver). */
let pushed = false;

export function navigate(path: string, opts: { replace?: boolean } = {}) {
  const hash = '#' + (path.startsWith('/') ? path : '/' + path);
  if (opts.replace) window.location.replace(hash);
  else {
    pushed = true;
    window.location.hash = hash;
  }
}

/** Vuelve atrás si venimos de dentro de la app; si no, a la ruta indicada. */
export function goBack(fallback = '/') {
  if (pushed) window.history.back();
  else navigate(fallback, { replace: true });
}
