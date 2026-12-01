import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u9.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u9: Unit = {
  id: 'u9',
  title: 'En el hotel',
  titleJp: 'ホテルで',
  description: 'Haz el check-in, pregunta horarios, pide lo que necesites y avisa si algo falla.',
  color: '#1098ad',
  n5: ['〜を おねがいします', 'から (desde) y まで (hasta)', 'Pasado educado: 〜ました', 'に (dónde está algo)'],
  phrases: [], // las frases están en u9.text.ts
  lessons: [
    {
      id: 'u9-l1',
      title: 'Llegar al hotel',
      kind: 'learn',
      phrases: ['u9-checkin', 'u9-yoyaku', 'u9-pasupooto'],
    },
    {
      id: 'u9-l2',
      title: 'Horarios',
      kind: 'learn',
      phrases: ['u9-choushoku', 'u9-shichiji', 'u9-checkout', 'u9-juuichiji'],
    },
    {
      id: 'u9-l3',
      title: 'Pedir cosas',
      kind: 'learn',
      phrases: ['u9-wifi', 'u9-nimotsu', 'u9-taoru'],
    },
    {
      id: 'u9-l4',
      title: 'Algo no va bien',
      kind: 'learn',
      phrases: ['u9-eakon', 'u9-kagi', 'u9-sugu'],
    },
    {
      id: 'u9-c',
      title: 'Llegada al ryokan',
      kind: 'conversation',
      conversation: {
        scene: 'Llegas a un ryokan, una posada tradicional. El recepcionista te recibe.',
        partner: { name: 'Sr. Sato', avatar: '🧑‍💼', voice: 'm' },
        turns: [], // el diálogo está en u9.text.ts
      },
    },
  ],
};
