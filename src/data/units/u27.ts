import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u27.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u27: Unit = {
  id: 'u27',
  title: 'Comparar y contar cómo fue',
  titleJp: 'くらべる',
  description: 'Di que algo no es caro, cuenta qué tal fue un viaje y compara dos cosas.',
  color: '#c92a2a',
  n5: ['Adjetivos い en negativo: 〜くないです', 'Adjetivos な en negativo: 〜じゃないです', 'Pasado: 〜かったです y 〜でした', 'Comparar: A は B より 〜', 'どちらが 〜 y 〜の ほうが', 'いちばん (el que más)'],
  phrases: [], // las frases están en u27.text.ts
  lessons: [
    {
      id: 'u27-l1',
      title: 'No es caro',
      kind: 'learn',
      phrases: ['u27-takakunai', 'u27-samukunai', 'u27-yokunai', 'u27-muzukashikunai'],
    },
    {
      id: 'u27-l2',
      title: 'No estoy libre',
      kind: 'learn',
      phrases: ['u27-shizukajanai', 'u27-sukijanai', 'u27-himajanai'],
    },
    {
      id: 'u27-l3',
      title: '¿Qué tal fue?',
      kind: 'learn',
      phrases: ['u27-oishikatta', 'u27-kireideshita', 'u27-takakunakatta', 'u27-samukatta'],
    },
    {
      id: 'u27-l4',
      title: 'Más que…',
      kind: 'learn',
      phrases: ['u27-yori', 'u27-dochira', 'u27-hougasuki', 'u27-ichiban'],
    },
    {
      id: 'u27-c',
      title: 'De vuelta de Kioto',
      kind: 'conversation',
      conversation: {
        scene: 'El lunes, en la oficina, la señora Suzuki te pregunta por tu fin de semana en Kioto.',
        partner: { name: 'Sra. Suzuki', avatar: '👩‍🦳', voice: 'f' },
        turns: [], // el diálogo está en u27.text.ts
      },
    },
  ],
};
