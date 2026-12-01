import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u20.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u20: Unit = {
  id: 'u20',
  title: 'En la caja del konbini',
  titleJp: 'レジで',
  description: 'Entiende lo que te preguntan al pagar (bolsa, calentar, palillos, tarjeta de puntos) y contesta sin dudar.',
  color: '#3d5a80',
  n5: ['お / ご (prefijo de cortesía)', '〜ますか para ofrecer algo', 'いいえ、だいじょうぶです (no, gracias)', 'Precios: 〜えん'],
  phrases: [], // las frases están en u20.text.ts
  lessons: [
    {
      id: 'u20-l1',
      title: 'Bolsa y palillos',
      kind: 'learn',
      phrases: ['u20-fukuro', 'u20-ohashi', 'u20-onegai', 'u20-iie'],
    },
    {
      id: 'u20-l2',
      title: '¿Se lo caliento?',
      kind: 'learn',
      phrases: ['u20-atatame', 'u20-tennai', 'u20-mochikaeri', 'u20-shoushou'],
    },
    {
      id: 'u20-l3',
      title: 'Puntos y pago',
      kind: 'learn',
      phrases: ['u20-pointo', 'u20-motteimasen', 'u20-oshiharai', 'u20-genkin'],
    },
    {
      id: 'u20-l4',
      title: 'El cambio',
      kind: 'learn',
      phrases: ['u20-oazukari', 'u20-otsuri', 'u20-reshiito', 'u20-mata'],
    },
    {
      id: 'u20-c',
      title: 'Un konbini a medianoche',
      kind: 'conversation',
      conversation: {
        scene: 'Es medianoche y entras en un konbini a por la cena: un bento y una bebida.',
        partner: { name: 'Dependiente', avatar: '🧑', voice: 'm' },
        turns: [], // el diálogo está en u20.text.ts
      },
    },
  ],
};
