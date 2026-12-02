import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u22.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u22: Unit = {
  id: 'u22',
  title: 'Comer fuera',
  titleJp: 'レストランで',
  description: 'Saca el ticket en la máquina, pide el ramen a tu gusto y explica lo que no puedes comer: alergias, carne, cerdo.',
  color: '#b3541e',
  n5: ['〜が たべられません (no puedo comer…)', '〜は はいって いますか (¿lleva…?)', '〜で おねがいします (elegir una opción)', 'ひとり・ふたり (personas)'],
  phrases: [], // las frases están en u22.text.ts
  lessons: [
    {
      id: 'u22-l1',
      title: 'La máquina de tickets',
      kind: 'learn',
      phrases: ['u22-hitori', 'u22-shokken', 'u22-tsukaikata', 'u22-osusume'],
    },
    {
      id: 'u22-l2',
      title: 'Ramen a tu gusto',
      kind: 'learn',
      phrases: ['u22-katame', 'u22-oomori', 'u22-futsuu', 'u22-kaedama'],
    },
    {
      id: 'u22-l3',
      title: 'Alergias y dieta',
      kind: 'learn',
      phrases: ['u22-taberaremasen', 'u22-bejitarian', 'u22-haitte', 'u22-arerugii'],
    },
    {
      id: 'u22-l4',
      title: 'En la mesa',
      kind: 'learn',
      phrases: ['u22-nuki', 'u22-onaji', 'u22-torizara', 'u22-betsubetsu'],
    },
    {
      id: 'u22-c',
      title: 'Un ramen sin cerdo',
      kind: 'conversation',
      conversation: {
        scene: 'Entras en un pequeño local de ramen con una máquina de tickets en la puerta. Tú no comes cerdo.',
        partner: { name: 'Cocinero', avatar: '👨‍🍳', voice: 'm' },
        turns: [], // el diálogo está en u22.text.ts
      },
    },
  ],
};
