import type { Settings } from '../engine/progress';

/** Colores de fondo de cada tema (también para la barra de estado del móvil). Igual que --paper en styles.css. */
const PAPER = { light: '#f5f0e6', dark: '#131416' };
const systemDark = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches;

/** Aplica el tema a la página. index.html hace lo mismo antes de cargar la app. */
export function applyTheme(theme: Settings['theme']) {
  const dark = theme === 'dark' || (theme !== 'light' && systemDark());
  const mode = dark ? 'dark' : 'light';
  document.documentElement.dataset.theme = mode;
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', PAPER[mode]);
}

/** Con «auto», vuelve a aplicar el tema cuando el sistema cambia de claro a oscuro. */
export function watchSystemTheme(onChange: () => void): () => void {
  if (typeof matchMedia === 'undefined') return () => {};
  const media = matchMedia('(prefers-color-scheme: dark)');
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}
