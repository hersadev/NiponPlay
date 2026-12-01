import type { Story, StoryMeta } from '../types';

/*
 * Historias cortas para leer y escuchar. Aquí solo está lo que se ve en la lista; el texto de
 * cada una está en stories/<id>.ts y se carga al abrirla, para que la app arranque más ligera.
 * Cada palabra lleva su significado (`kana|romaji|significado`, con `_` como espacio) y se puede
 * tocar. En las preguntas, la primera opción es la correcta: se barajan al mostrarlas.
 */
export const STORIES: StoryMeta[] = [
  {
    id: 's1',
    title: 'Una mañana en el parque',
    titleJp: 'こうえんの あさ',
    summary: 'Sales a pasear temprano y te cruzas con la señora Tanaka y su perro.',
    unlockAfter: 'u1-c',
  },
  {
    id: 's2',
    title: 'La clase nueva',
    titleJp: 'あたらしい クラス',
    summary: 'Primer día en la escuela de idiomas: el profesor pide que os presentéis.',
    unlockAfter: 'u2-c',
  },
  {
    id: 's3',
    title: 'Ramen en Osaka',
    titleJp: 'おおさかの ラーメン',
    summary: 'En un restaurante de ramen, alguien te oye hablar y quiere saber de dónde eres.',
    unlockAfter: 'u3-c',
  },
  {
    id: 's4',
    title: 'Mi primer konbini',
    titleJp: 'はじめての コンビニ',
    summary: 'Entras en una tienda abierta 24 horas a comprar la cena.',
    unlockAfter: 'u4-c',
  },
  {
    id: 's5',
    title: 'El niño perdido',
    titleJp: 'まいごの こ',
    summary: 'Cerca de la estación, un niño llora porque no encuentra a su madre.',
    unlockAfter: 'u5-c',
  },
  {
    id: 's6',
    title: 'Noche de karaoke',
    titleJp: 'カラオケの よる',
    summary: 'Yuki te invita al karaoke y aparece Kenta, que llega tarde.',
    unlockAfter: 'u6-c',
  },
  {
    id: 's7',
    title: 'Fuegos artificiales',
    titleJp: 'はなび',
    summary: 'Quedas con Yuki para ver los fuegos de verano, pero ella no aparece…',
    unlockAfter: 'u7-c',
  },
  {
    id: 's8',
    title: 'Un sábado en Akihabara',
    titleJp: 'アキバの どようび',
    summary: 'Buscas una edición limitada por las tiendas de Akihabara y acabas conociendo a una cosplayer.',
    unlockAfter: 'u8-c',
  },
  {
    id: 's9',
    title: 'Una noche en el ryokan',
    titleJp: 'りょかんの よる',
    summary: 'Hace un calor horrible en tu habitación y el aire acondicionado no quiere encenderse.',
    unlockAfter: 'u9-c',
  },
  {
    id: 's10',
    title: 'El paraguas equivocado',
    titleJp: 'まちがえた かさ',
    summary: 'Sales de la tienda con un paraguas azul… pero no es el tuyo.',
    unlockAfter: 'u10-c',
  },
  {
    id: 's11',
    title: 'Otoño en Kioto',
    titleJp: 'きょうとの あき',
    summary: 'Visitas un templo de Kioto con Yuki en plena temporada de hojas rojas.',
    unlockAfter: 'u11-c',
  },
];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);

/** El texto de cada historia, en un fichero aparte que se descarga al abrirla. */
const CONTENT = {
  s1: () => import('./stories/s1'),
  s2: () => import('./stories/s2'),
  s3: () => import('./stories/s3'),
  s4: () => import('./stories/s4'),
  s5: () => import('./stories/s5'),
  s6: () => import('./stories/s6'),
  s7: () => import('./stories/s7'),
  s8: () => import('./stories/s8'),
  s9: () => import('./stories/s9'),
  s10: () => import('./stories/s10'),
  s11: () => import('./stories/s11'),
};

/** Carga una historia entera (lista + texto). */
export async function loadStory(id: string): Promise<Story | undefined> {
  const meta = storyById(id);
  const load = CONTENT[id as keyof typeof CONTENT];
  if (!meta || !load) return undefined;
  return { ...meta, ...(await load()).default };
}
