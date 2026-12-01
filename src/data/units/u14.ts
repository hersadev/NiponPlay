import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u14.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u14: Unit = {
  id: 'u14',
  title: 'Uni y バイト',
  titleJp: 'だいがくと バイト',
  description: 'La vida en la universidad y un trabajo a tiempo parcial: clases, exámenes, la entrevista y los compañeros.',
  color: '#495057',
  n5: ['ある (forma simple de あります)', 'に para la frecuencia: しゅうに 〜かい', 'Contadores 〜ねんせい y 〜かい', 'Pasado simple: つかれた', '〜て います (buscar, estudiar)'],
  phrases: [], // las frases están en u14.text.ts
  lessons: [
    {
      id: 'u14-l1',
      title: 'En el campus',
      kind: 'learn',
      phrases: ['u14-nannensei', 'u14-ninensei', 'u14-senkou', 'u14-keizai'],
    },
    {
      id: 'u14-l2',
      title: 'Clases y exámenes',
      kind: 'learn',
      phrases: ['u14-jugyou', 'u14-yasumi', 'u14-shiken', 'u14-tsukareta'],
    },
    {
      id: 'u14-l3',
      title: 'Buscar バイト',
      kind: 'learn',
      phrases: ['u14-baito', 'u14-shuu3', 'u14-keiken', 'u14-ganbarimasu'],
    },
    {
      id: 'u14-l4',
      title: 'Entre compañeros',
      kind: 'learn',
      phrases: ['u14-otsukare', 'u14-osakini', 'u14-shift'],
    },
    {
      id: 'u14-c',
      title: 'La entrevista',
      kind: 'conversation',
      conversation: {
        scene: 'Entrevista para trabajar en un café cerca de la universidad. Te recibe el encargado.',
        partner: { name: 'Sr. Ito', avatar: '👨‍💼', voice: 'm' },
        turns: [], // el diálogo está en u14.text.ts
      },
    },
  ],
};
