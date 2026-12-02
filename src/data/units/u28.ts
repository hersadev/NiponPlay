import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u28.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u28: Unit = {
  id: 'u28',
  title: 'Por qué y cuándo',
  titleJp: 'どうして・いつ',
  description: 'Explica por qué haces las cosas y cuéntalas en orden: cuando, antes de y después de.',
  color: '#1864ab',
  n5: ['どうして (¿por qué?)', 'から (porque)', '〜とき (cuando)', 'Diccionario + まえに (antes de)', '〜た あとで (después de)', '〜の まえに・〜の あとで'],
  phrases: [], // las frases están en u28.text.ts
  lessons: [
    {
      id: 'u28-l1',
      title: '¿Por qué?',
      kind: 'learn',
      phrases: ['u28-doushite', 'u28-sukidakara', 'u28-onaka'],
    },
    {
      id: 'u28-l2',
      title: 'Así que…',
      kind: 'learn',
      phrases: ['u28-tsukareta', 'u28-takaikara', 'u28-ameda', 'u28-shiken'],
    },
    {
      id: 'u28-l3',
      title: 'Cuando…',
      kind: 'learn',
      phrases: ['u28-kodomo', 'u28-himanatoki', 'u28-ikutoki', 'u28-samuitoki'],
    },
    {
      id: 'u28-l4',
      title: 'Antes y después',
      kind: 'learn',
      phrases: ['u28-nerumaeni', 'u28-shokujinomae', 'u28-shigotonoato', 'u28-tabetaato'],
    },
    {
      id: 'u28-c',
      title: 'Un café después de clase',
      kind: 'conversation',
      conversation: {
        scene: 'En la cafetería de la universidad, tu compañera Yui quiere conocerte un poco mejor.',
        partner: { name: 'Yui', avatar: '👧', voice: 'f' },
        turns: [], // el diálogo está en u28.text.ts
      },
    },
  ],
};
