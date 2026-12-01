import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u7.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u7: Unit = {
  id: 'u7',
  title: 'La hora y los planes',
  titleJp: 'じかんと やくそく',
  description: 'Pregunta la hora, queda con amigos y acuerda dónde veros.',
  color: '#4263eb',
  n5: ['La hora: 〜じ y 〜はん', 'に para el momento', 'で para el lugar de una acción', '〜ましょう (proponer)', 'Días de la semana'],
  phrases: [], // las frases están en u7.text.ts
  lessons: [
    {
      id: 'u7-l1',
      title: 'La hora',
      kind: 'learn',
      phrases: ['u7-nanji', 'u7-sanji', 'u7-kujihan'],
    },
    {
      id: 'u7-l2',
      title: '¿Tienes tiempo?',
      kind: 'learn',
      phrases: ['u7-hima', 'u7-isogashii', 'u7-doyoubi', 'u7-daijoubu'],
    },
    {
      id: 'u7-l3',
      title: 'Quedar',
      kind: 'learn',
      phrases: ['u7-nanjini', 'u7-juujini', 'u7-ekide'],
    },
    {
      id: 'u7-l4',
      title: 'Hasta pronto',
      kind: 'learn',
      phrases: ['u7-tanoshimi', 'u7-jaane'],
    },
    {
      id: 'u7-c',
      title: '¿Quedamos?',
      kind: 'conversation',
      conversation: {
        scene: 'Yuki te escribe para quedar este fin de semana.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [], // el diálogo está en u7.text.ts
      },
    },
  ],
};
