import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { loadContent } from './data';
import { registerServiceWorker } from './services/install';
import { StoreProvider } from './state/store';
import './styles.css';

registerServiceWorker();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <StoreProvider>
        <App />
      </StoreProvider>
    </ErrorBoundary>
  </StrictMode>,
);

// El texto de las líneas y del kanji y las pantallas de lección no hacen falta para pintar la
// ruta: se descargan en cuanto el móvil está libre, para que al tocar «Empezar» ya estén.
const whenIdle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 300));
whenIdle(() => void Promise.all([loadContent(), import('./screens/LessonRoutes')]).catch(() => {}), { timeout: 2000 });
