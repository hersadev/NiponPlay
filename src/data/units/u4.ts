import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u4.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u4: Unit = {
  id: 'u4',
  title: 'En la cafetería',
  titleJp: 'カフェで',
  description: 'Pide, pregunta el precio, paga y da las gracias por la comida.',
  color: '#0ca678',
  n5: ['〜を ください', 'これ・それ・あれ', 'Números y precios en 〜えん', 'いくら (¿cuánto?)', 'で (medio: カードで)'],
  phrases: [], // las frases están en u4.text.ts
  lessons: [
    {
      id: 'u4-l1',
      title: 'Pedir algo de beber',
      kind: 'learn',
      phrases: ['u4-irasshaimase', 'u4-koohii', 'u4-ocha', 'u4-mizu'],
    },
    {
      id: 'u4-l2',
      title: 'Señalar y pedir',
      kind: 'learn',
      phrases: ['u4-kore', 'u4-keeki', 'u4-haidouzo'],
    },
    {
      id: 'u4-l3',
      title: 'Pagar',
      kind: 'learn',
      phrases: ['u4-ikura', 'u4-gohyaku', 'u4-kaado'],
    },
    {
      id: 'u4-l4',
      title: 'A la mesa',
      kind: 'learn',
      phrases: ['u4-itadakimasu', 'u4-oishii', 'u4-gochisousama'],
    },
    {
      id: 'u4-c',
      title: 'Un café en Kioto',
      kind: 'conversation',
      conversation: {
        scene: 'Entras en una pequeña cafetería de Kioto con ganas de un café y algo dulce.',
        partner: { name: 'Camarera', avatar: '👩‍🍳', voice: 'f' },
        turns: [], // el diálogo está en u4.text.ts
      },
    },
  ],
};
