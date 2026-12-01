import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u6.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u6: Unit = {
  id: 'u6',
  title: 'Gustos y aficiones',
  titleJp: 'すきな もの',
  description: 'Cuenta qué te gusta, pregunta por aficiones e invita a planes.',
  color: '#d6336c',
  n5: ['〜が すきです', 'は para contrastar', 'も (también)', '〜ませんか (invitar)', 'あまり + negativa'],
  phrases: [], // las frases están en u6.text.ts
  lessons: [
    {
      id: 'u6-l1',
      title: 'Lo que me gusta',
      kind: 'learn',
      phrases: ['u6-nanigasuki', 'u6-sushi', 'u6-anime'],
    },
    {
      id: 'u6-l2',
      title: 'Lo que no tanto',
      kind: 'learn',
      phrases: ['u6-nattou', 'u6-watashimo', 'u6-iidesune'],
    },
    {
      id: 'u6-l3',
      title: 'Aficiones',
      kind: 'learn',
      phrases: ['u6-shumi', 'u6-ongaku', 'u6-sakkaa', 'u6-yoku'],
    },
    {
      id: 'u6-l4',
      title: 'Invitar',
      kind: 'learn',
      phrases: ['u6-issho', 'u6-zehi'],
    },
    {
      id: 'u6-c',
      title: 'Nueva amistad',
      kind: 'conversation',
      conversation: {
        scene: 'En un intercambio de idiomas conoces a Yuki. Charláis sobre lo que os gusta.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [], // el diálogo está en u6.text.ts
      },
    },
  ],
};
