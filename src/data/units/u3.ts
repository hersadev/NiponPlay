import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u3.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u3: Unit = {
  id: 'u3',
  title: '¿De dónde eres?',
  titleJp: 'しゅっしん',
  description: 'Habla de tu país, dónde vives y qué idiomas hablas.',
  color: '#7048e8',
  n5: ['から (desde)', 'Nacionalidad 〜じん e idioma 〜ご', 'どこ / どちら (¿dónde?)', 'できます (saber hacer)', 'Partícula final ね'],
  phrases: [], // las frases están en u3.text.ts
  lessons: [
    {
      id: 'u3-l1',
      title: 'Países',
      kind: 'learn',
      phrases: ['u3-okuni', 'u3-supeinkara', 'u3-mekishiko'],
    },
    {
      id: 'u3-l2',
      title: 'Nacionalidades e idiomas',
      kind: 'learn',
      phrases: ['u3-supeinjin', 'u3-nihonjin', 'u3-supeingo', 'u3-sukoshi'],
    },
    {
      id: 'u3-l3',
      title: '¿Dónde vives?',
      kind: 'learn',
      phrases: ['u3-dokosunde', 'u3-oosaka'],
    },
    {
      id: 'u3-l4',
      title: 'Cumplidos',
      kind: 'learn',
      phrases: ['u3-benkyou', 'u3-jouzu', 'u3-madamada'],
    },
    {
      id: 'u3-c',
      title: 'En el tren',
      kind: 'conversation',
      conversation: {
        scene: 'En el tren de Kioto, una señora te oye hablar japonés y se interesa por ti.',
        partner: { name: 'Sra. Yamada', avatar: '👩‍🦳', voice: 'f' },
        turns: [], // el diálogo está en u3.text.ts
      },
    },
  ],
};
