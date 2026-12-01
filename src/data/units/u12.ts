import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u12.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u12: Unit = {
  id: 'u12',
  title: 'Con amigos',
  titleJp: 'タメぐち',
  description: 'Habla de tú a tú: el japonés informal de los amigos, los mensajes y las series.',
  color: '#2f7a3a',
  n5: ['Estilo informal (forma simple)', 'だ: forma simple de です', 'Preguntas sin か', 'Partículas finales よ y ね', '〜ている (〜てる al hablar)'],
  phrases: [], // las frases están en u12.text.ts
  lessons: [
    {
      id: 'u12-l1',
      title: '¿Qué tal?',
      kind: 'learn',
      phrases: ['u12-genki', 'u12-genkidayo', 'u12-hisashiburi'],
    },
    {
      id: 'u12-l2',
      title: 'Sí, no y vale',
      kind: 'learn',
      phrases: ['u12-sousoudayo', 'u12-uun', 'u12-ii', 'u12-iiyo'],
    },
    {
      id: 'u12-l3',
      title: 'Jerga',
      kind: 'learn',
      phrases: ['u12-yabai', 'u12-majide', 'u12-ukeru', 'u12-ganbatte'],
    },
    {
      id: 'u12-l4',
      title: 'Por LINE',
      kind: 'learn',
      phrases: ['u12-nanishiteru', 'u12-ashitahima', 'u12-ryoukai', 'u12-matane'],
    },
    {
      id: 'u12-c',
      title: 'Mensajes con Yui',
      kind: 'conversation',
      conversation: {
        scene: 'Viernes por la tarde. Tu amiga Yui te escribe por LINE después de semanas sin hablar.',
        partner: { name: 'Yui', avatar: '👧', voice: 'f' },
        turns: [], // el diálogo está en u12.text.ts
      },
    },
  ],
};
