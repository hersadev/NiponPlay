import s1 from '../assets/covers/s1.svg';
import s2 from '../assets/covers/s2.svg';
import s3 from '../assets/covers/s3.svg';
import s4 from '../assets/covers/s4.svg';
import s5 from '../assets/covers/s5.svg';
import s6 from '../assets/covers/s6.svg';
import s7 from '../assets/covers/s7.svg';
import s8 from '../assets/covers/s8.svg';
import s9 from '../assets/covers/s9.svg';
import s10 from '../assets/covers/s10.svg';
import s11 from '../assets/covers/s11.svg';

/**
 * Portadas de las historias: ilustraciones de tinta y bermellón en src/assets/covers/<id>.svg.
 * Son ficheros aparte (no van dentro del JS) y el service worker los guarda para usarlos sin conexión.
 */
export const COVERS: Record<string, string> = { s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11 };

/** La portada de una historia; bloqueada, en gris y difuminada para no destripar nada. */
export function StoryCover({ id, locked, className = '' }: { id: string; locked?: boolean; className?: string }) {
  const src = COVERS[id];
  if (!src) return null;
  return <img className={`story-art ${locked ? 'locked' : ''} ${className}`} src={src} alt="" width={240} height={100} decoding="async" loading="lazy" draggable={false} />;
}
