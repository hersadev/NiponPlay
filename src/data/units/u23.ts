import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u23.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Va justo después de «Farmacia y médico» (u18), que ya enseña el 119, el 110 y a pedir socorro.
 */
export const u23: Unit = {
  id: 'u23',
  title: 'Problemas y emergencias',
  titleJp: 'こまった とき',
  description: 'Recupera lo que has perdido en el 交番, apáñatelas cuando el tren se retrasa o no sale, y entiende los avisos de un terremoto.',
  color: '#b02525',
  n5: ['〜を なくしました・わすれました', '〜て います (lo que está pasando)', '〜て ください en los avisos', 'いつごろ (¿hacia cuándo?)'],
  phrases: [], // las frases están en u23.text.ts
  lessons: [
    {
      id: 'u23-l1',
      title: 'Lo he perdido',
      kind: 'learn',
      phrases: ['u23-saifu', 'u23-kasa', 'u23-kouban', 'u23-kuroi'],
    },
    {
      id: 'u23-l2',
      title: 'El tren no viene',
      kind: 'learn',
      phrases: ['u23-okurete', 'u23-unkyuu', 'u23-itsugoro', 'u23-hoka'],
    },
    {
      id: 'u23-l3',
      title: '¡Terremoto!',
      kind: 'learn',
      phrases: ['u23-jishin', 'u23-mamotte', 'u23-takai', 'u23-hinanjo'],
    },
    {
      id: 'u23-l4',
      title: 'Después del susto',
      kind: 'learn',
      phrases: ['u23-daijoubu', 'u23-juuden', 'u23-kazoku', 'u23-dousureba'],
    },
    {
      id: 'u23-c',
      title: 'Trenes parados',
      kind: 'conversation',
      conversation: {
        scene: 'Acaba de haber un terremoto pequeño. Todos los trenes se han parado y te acercas a un empleado de la estación.',
        partner: { name: 'Empleado de la estación', avatar: '🧑‍💼', voice: 'm' },
        turns: [], // el diálogo está en u23.text.ts
      },
    },
  ],
};
