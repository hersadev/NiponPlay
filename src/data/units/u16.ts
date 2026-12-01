import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u16.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u16: Unit = {
  id: 'u16',
  title: 'Izakaya',
  titleJp: 'いざかや',
  description: 'Una noche en la taberna japonesa: pedir, brindar, pagar entre amigos y no perder el último tren.',
  color: '#e67700',
  n5: ['Contar personas: ひとり, ふたり, 〜にん', 'Contar cosas: ひとつ, ふたつ…', '〜を ください / 〜を おねがいします', 'Precios en 〜えん', 'で (de qué manera: わりかんで)'],
  phrases: [], // las frases están en u16.text.ts
  lessons: [
    {
      id: 'u16-l1',
      title: 'Entrar y pedir',
      kind: 'learn',
      phrases: ['u16-nanmeisama', 'u16-yonin', 'u16-toriaezu', 'u16-uuroncha'],
    },
    {
      id: 'u16-l2',
      title: '¡Kanpai!',
      kind: 'learn',
      phrases: ['u16-kanpai', 'u16-osusume', 'u16-yakitori', 'u16-meccha'],
    },
    {
      id: 'u16-l3',
      title: 'La cuenta',
      kind: 'learn',
      phrases: ['u16-okaikei', 'u16-warikan', 'u16-hitori', 'u16-ogoru'],
    },
    {
      id: 'u16-l4',
      title: 'Una noche larga',
      kind: 'learn',
      phrases: ['u16-nijikai', 'u16-shuuden', 'u16-yotta', 'u16-sorosoro'],
    },
    {
      id: 'u16-c',
      title: 'Noche de izakaya',
      kind: 'conversation',
      conversation: {
        scene: 'Viernes por la noche. Entras con tres amigos en un izakaya lleno de gente.',
        partner: { name: 'Camarero', avatar: '🧑‍🍳', voice: 'm' },
        turns: [], // el diálogo está en u16.text.ts
      },
    },
  ],
};
