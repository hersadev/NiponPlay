import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u5.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u5: Unit = {
  id: 'u5',
  title: 'Preguntar el camino',
  titleJp: 'みちを きく',
  description: 'Encuentra la estación, entiende las indicaciones y pide ayuda si te pierdes.',
  color: '#f76707',
  n5: ['どこ (¿dónde?)', '〜て ください', 'Cómo se forma la て', 'みぎ・ひだり・まっすぐ', 'Adjetivos い: ちかい, とおい'],
  phrases: [], // las frases están en u5.text.ts
  lessons: [
    {
      id: 'u5-l1',
      title: '¿Dónde está…?',
      kind: 'learn',
      phrases: ['u5-eki', 'u5-toire', 'u5-asoko'],
    },
    {
      id: 'u5-l2',
      title: 'Indicaciones',
      kind: 'learn',
      phrases: ['u5-massugu', 'u5-migi', 'u5-hidari'],
    },
    {
      id: 'u5-l3',
      title: '¿Cerca o lejos?',
      kind: 'learn',
      phrases: ['u5-chikai', 'u5-tooi', 'u5-gofun'],
    },
    {
      id: 'u5-l4',
      title: 'Me he perdido',
      kind: 'learn',
      phrases: ['u5-mayoimashita', 'u5-kokowa', 'u5-chizu'],
    },
    {
      id: 'u5-c',
      title: 'Perdido/a en Shibuya',
      kind: 'conversation',
      conversation: {
        scene: 'Buscas la estación y te acercas a un koban, un pequeño puesto de policía.',
        partner: { name: 'Policía', avatar: '👮', voice: 'm' },
        turns: [], // el diálogo está en u5.text.ts
      },
    },
  ],
};
