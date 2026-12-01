import { Component, lazy, Suspense, use, type ComponentType, type ReactNode } from 'react';
import { loadContent } from '../data';
import { Loading } from './ui';

/**
 * Pantallas que se descargan aparte, al abrirlas: la app arranca solo con lo necesario para
 * la ruta y las lecciones. El service worker las guarda todas tras la primera visita.
 *
 *   const Profile = deferred(() => import('../screens/Profile'), (m) => m.Profile);
 */
export function deferred<M, P extends object>(load: () => Promise<M>, pick: (m: M) => ComponentType<P>) {
  return lazy(async () => ({ default: pick(await load()) }));
}

/** El error de un trozo que no se ha podido descargar (cada navegador lo dice a su manera). */
const isChunkError = (e: unknown) =>
  e instanceof Error && /dynamically imported module|Importing a module script failed|error loading dynamically|Failed to fetch/i.test(e.message);

/**
 * Si el trozo no llega (sin conexión antes de tenerlo guardado), muestra `failed` en su sitio
 * en vez de tumbar la app. Cualquier otro error sigue hasta el ErrorBoundary de siempre.
 */
class ChunkBoundary extends Component<{ failed: ReactNode; children: ReactNode }, { error: unknown }> {
  state = { error: null as unknown };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (!isChunkError(error)) throw error;
    return this.props.failed;
  }
}

/** Suspense + ChunkBoundary: lo que se ve mientras llega y si no llega. */
export function Deferred({ children, loading = <Loading />, failed }: { children: ReactNode; loading?: ReactNode; failed: ReactNode }) {
  return (
    <ChunkBoundary failed={failed}>
      <Suspense fallback={loading}>{children}</Suspense>
    </ChunkBoundary>
  );
}

/**
 * Lo que genera ejercicios o muestra japonés necesita el contenido que se carga aparte (texto de
 * las líneas y del kanji): espera a que llegue, aunque normalmente ya está, porque se precarga al
 * abrir la app. Va dentro de un <Deferred>, y lo que lea ese contenido, en un componente hijo:
 * los hijos JSX se evalúan antes de esperar.
 */
export function NeedsContent({ children }: { children: ReactNode }) {
  use(loadContent());
  return children;
}
