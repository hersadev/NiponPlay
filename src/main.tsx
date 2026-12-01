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

// El texto de las líneas y del kanji no hace falta para pintar la ruta: se descarga en cuanto
// el móvil está libre, para que al tocar «Empezar» ya esté.
const whenIdle = window.requestIdleCallback ?? ((fn: () => void) => setTimeout(fn, 300));
whenIdle(() => void loadContent().catch(() => {}), { timeout: 2000 });
