import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u13.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u13: Unit = {
  id: 'u13',
  title: 'Verbos: forma simple',
  titleJp: 'ふつうけい',
  description: 'La forma de diccionario, la negativa en ない y el pasado en た: el japonés de los amigos, el manga y las series.',
  color: '#a0522d',
  n5: ['Forma de diccionario', 'Negativa: 〜ない', 'Pasado: 〜た', 'Pasado negativo: 〜なかった', 'Adjetivos い en pasado: 〜かった'],
  phrases: [], // las frases están en u13.text.ts
  lessons: [
    {
      id: 'u13-l1',
      title: 'La forma de diccionario',
      kind: 'learn',
      phrases: ['u13-iku', 'u13-taberu', 'u13-miru', 'u13-suru'],
    },
    {
      id: 'u13-l2',
      title: 'Negativa: 〜ない',
      kind: 'learn',
      phrases: ['u13-tabenai', 'u13-ikanai', 'u13-wakaranai', 'u13-issho'],
    },
    {
      id: 'u13-l3',
      title: 'Pasado: 〜た',
      kind: 'learn',
      phrases: ['u13-tabeta', 'u13-mita', 'u13-itta', 'u13-tanoshikatta'],
    },
    {
      id: 'u13-l4',
      title: 'Pasado negativo: 〜なかった',
      kind: 'learn',
      phrases: ['u13-nenakatta', 'u13-minakatta', 'u13-owatta'],
    },
    {
      id: 'u13-c',
      title: 'Lunes en la uni',
      kind: 'conversation',
      conversation: {
        scene: 'Lunes por la mañana en la universidad. Tu amigo Kenta te pregunta por el fin de semana.',
        partner: { name: 'Kenta', avatar: '🧑', voice: 'm' },
        turns: [], // el diálogo está en u13.text.ts
      },
    },
  ],
};
