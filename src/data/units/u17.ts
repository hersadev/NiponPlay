import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u17.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u17: Unit = {
  id: 'u17',
  title: 'Tren y metro',
  titleJp: 'でんしゃと ちかてつ',
  description: 'Billetes, tarjetas IC, andenes, transbordos y taxis: muévete por Japón sin perderte.',
  color: '#087f5b',
  n5: ['まで (hasta)', 'で para el lugar: どこで', '〜たいです (querer hacer algo)', 'Números de andén: 〜ばんせん', 'Verbos de movimiento: とまります, おります'],
  phrases: [], // las frases están en u17.text.ts
  lessons: [
    {
      id: 'u17-l1',
      title: 'Billetes y tarjeta IC',
      kind: 'learn',
      phrases: ['u17-kippu', 'u17-ic', 'u17-ikura'],
    },
    {
      id: 'u17-l2',
      title: '¿Qué tren cojo?',
      kind: 'learn',
      phrases: ['u17-kono', 'u17-nanbansen', 'u17-norikae', 'u17-kaisoku'],
    },
    {
      id: 'u17-l3',
      title: 'En el metro',
      kind: 'learn',
      phrases: ['u17-tsugi', 'u17-oriru', 'u17-manin', 'u17-deguchi'],
    },
    {
      id: 'u17-l4',
      title: 'Imprevistos y taxi',
      kind: 'learn',
      phrases: ['u17-norisugoshita', 'u17-chikatetsu', 'u17-takushii'],
    },
    {
      id: 'u17-c',
      title: 'En la estación de Tokio',
      kind: 'conversation',
      conversation: {
        scene: 'Estación de Tokio, hora punta. Tu tarjeta no tiene saldo y tienes que llegar a Shinjuku.',
        partner: { name: 'Empleada de la estación', avatar: '👩‍✈️', voice: 'f' },
        turns: [], // el diálogo está en u17.text.ts
      },
    },
  ],
};
