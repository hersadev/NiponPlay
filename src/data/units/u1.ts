import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u1.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u1: Unit = {
  id: 'u1',
  title: 'Saludos',
  titleJp: 'あいさつ',
  description: 'Saluda, da las gracias y despídete como en Japón.',
  color: '#da3437',
  n5: ['Saludos y fórmulas de cortesía', 'Preguntas con か', 'Responder con はい'],
  phrases: [], // las frases están en u1.text.ts
  lessons: [
    {
      id: 'u1-l1',
      title: 'Saludar',
      kind: 'learn',
      phrases: ['u1-konnichiwa', 'u1-ohayou', 'u1-konbanwa'],
    },
    {
      id: 'u1-l2',
      title: 'Gracias y perdón',
      kind: 'learn',
      phrases: ['u1-arigatou', 'u1-douitashimashite', 'u1-sumimasen'],
    },
    {
      id: 'u1-l3',
      title: 'Despedirse',
      kind: 'learn',
      phrases: ['u1-sayounara', 'u1-oyasumi', 'u1-mataashita', 'u1-jaamata'],
    },
    {
      id: 'u1-l4',
      title: '¿Qué tal?',
      kind: 'learn',
      phrases: ['u1-ogenki', 'u1-genki'],
    },
    {
      id: 'u1-c',
      title: 'Buenos días, vecina',
      kind: 'conversation',
      conversation: {
        scene: 'Sales de casa a las 8 de la mañana y te encuentras con la señora Tanaka, tu vecina.',
        partner: { name: 'Sra. Tanaka', avatar: '👵', voice: 'f' },
        turns: [], // el diálogo está en u1.text.ts
      },
    },
  ],
};
