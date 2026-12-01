import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u11.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u11: Unit = {
  id: 'u11',
  title: 'Paisajes',
  titleJp: 'けしき',
  description: 'Describe montañas, mares y estaciones, y comenta el tiempo durante un viaje.',
  color: '#f59f00',
  n5: ['Adjetivos い y な', '〜ています (acción en curso)', 'とても (muy)', 'ね para compartir'],
  phrases: [], // las frases están en u11.text.ts
  lessons: [
    {
      id: 'u11-l1',
      title: '¡Qué bonito!',
      kind: 'learn',
      phrases: ['u11-kirei', 'u11-sugoi', 'u11-keshiki'],
    },
    {
      id: 'u11-l2',
      title: 'Montañas y mar',
      kind: 'learn',
      phrases: ['u11-fujisan', 'u11-yama', 'u11-umi', 'u11-shizuka'],
    },
    {
      id: 'u11-l3',
      title: 'Las estaciones',
      kind: 'learn',
      phrases: ['u11-sakura', 'u11-kouyou', 'u11-yuki'],
    },
    {
      id: 'u11-l4',
      title: 'De excursión',
      kind: 'learn',
      phrases: ['u11-tenki', 'u11-samui', 'u11-issho'],
    },
    {
      id: 'u11-c',
      title: 'Excursión a Hakone',
      kind: 'conversation',
      conversation: {
        scene: 'Yuki y tú pasáis el día en Hakone, junto a un lago con vistas al monte Fuji.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [], // el diálogo está en u11.text.ts
      },
    },
  ],
};
