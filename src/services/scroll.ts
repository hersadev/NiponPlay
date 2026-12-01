/**
 * Baja la página hasta dejar el final de `el` a la vista. La barra de abajo de las lecciones
 * e historias (.session-foot) es fija y tapa el final de la pantalla, así que se deja por
 * encima de ella: scrollIntoView no la tiene en cuenta. Nunca sube.
 */
export function scrollAboveFooter(el: Element | null) {
  if (!el) return;
  const foot = document.querySelector<HTMLElement>('.session-foot');
  const covered = (foot?.offsetHeight ?? 0) + 12;
  const top = window.scrollY + el.getBoundingClientRect().bottom - (window.innerHeight - covered);
  if (top > window.scrollY + 1) window.scrollTo({ top, behavior: 'smooth' });
}
