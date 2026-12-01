import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u2.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u2: Unit = {
  id: 'u2',
  title: 'Presentarse',
  titleJp: 'じこしょうかい',
  description: 'Di cómo te llamas, a qué te dedicas y pregunta a los demás.',
  color: '#1b74c8',
  n5: ['A は B です', 'Negación: じゃありません', 'なん (¿qué?)', 'さん detrás del nombre', 'も (también)'],
  phrases: [], // las frases están en u2.text.ts
  lessons: [
    {
      id: 'u2-l1',
      title: 'Me llamo…',
      kind: 'learn',
      phrases: ['u2-hajimemashite', 'u2-watashiwa', 'u2-yoroshiku'],
    },
    {
      id: 'u2-l2',
      title: '¿Cómo te llamas?',
      kind: 'learn',
      phrases: ['u2-onamae', 'u2-tanakadesu', 'u2-kochirakoso'],
    },
    {
      id: 'u2-l3',
      title: 'Profesiones',
      kind: 'learn',
      phrases: ['u2-gakusei', 'u2-kaishain', 'u2-oshigoto'],
    },
    {
      id: 'u2-l4',
      title: 'Sí y no',
      kind: 'learn',
      phrases: ['u2-tanakasan', 'u2-haisou', 'u2-iie'],
    },
    {
      id: 'u2-c',
      title: 'Primer día de clase',
      kind: 'conversation',
      conversation: {
        scene: 'Primer día en la escuela de idiomas de Osaka. Un chico se sienta a tu lado.',
        partner: { name: 'Kenta', avatar: '🧑', voice: 'm' },
        turns: [], // el diálogo está en u2.text.ts
      },
    },
  ],
};
