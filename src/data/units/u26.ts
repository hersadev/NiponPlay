import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u26.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Pensada para quien va a Japón con una Working Holiday: los trámites y la vida en un piso.
 */
export const u26: Unit = {
  id: 'u26',
  title: 'Vivir en Japón',
  titleJp: 'にほんで くらす',
  description: 'Para una Working Holiday: el 区役所, la tarjeta de residencia, la SIM, el banco, buscar piso y separar la basura.',
  color: '#2b6cb0',
  n5: ['〜が ほしいです (quiero algo)', '〜たいです (quiero hacer algo)', 'までに (antes de)', 'なんようび (¿qué día?)'],
  phrases: [], // las frases están en u26.text.ts
  lessons: [
    {
      id: 'u26-l1',
      title: 'En el 区役所',
      kind: 'learn',
      phrases: ['u26-juumin', 'u26-zairyuu', 'u26-madoguchi', 'u26-kakikata'],
    },
    {
      id: 'u26-l2',
      title: 'Móvil y banco',
      kind: 'learn',
      phrases: ['u26-sim', 'u26-kouza', 'u26-hanko', 'u26-bangou'],
    },
    {
      id: 'u26-l3',
      title: 'Buscar piso',
      kind: 'learn',
      phrases: ['u26-heya', 'u26-yachin', 'u26-shikikin', 'u26-ekikara'],
    },
    {
      id: 'u26-l4',
      title: 'La basura',
      kind: 'learn',
      phrases: ['u26-moeru', 'u26-nanigomi', 'u26-asa', 'u26-shirimasen'],
    },
    {
      id: 'u26-c',
      title: 'La vecina y la basura',
      kind: 'conversation',
      conversation: {
        scene: 'Acabas de mudarte a un piso en Tokio con tu visado de Working Holiday. La vecina de al lado llama a la puerta con el calendario de la basura.',
        partner: { name: 'Sra. Suzuki', avatar: '👩‍🦳', voice: 'f' },
        turns: [], // el diálogo está en u26.text.ts
      },
    },
  ],
};
