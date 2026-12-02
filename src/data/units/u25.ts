import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u25.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Va pronto en la ruta (tras «Cuando no entiendes»): la familia sale en las primeras charlas.
 */
export const u25: Unit = {
  id: 'u25',
  title: 'Familia y gente',
  titleJp: 'かぞく',
  description: 'Habla de tu familia y pregunta por la de los demás: はは para tu madre, おかあさん para la de otro. Y enseña fotos: ¿quién es?',
  color: '#9c4221',
  n5: ['はは・ちち y おかあさん・おとうさん', 'います (hay, para personas)', 'ひとり・ふたり・〜にん', '〜さい (la edad)', 'だれ (¿quién?)'],
  phrases: [], // las frases están en u25.text.ts
  lessons: [
    {
      id: 'u25-l1',
      title: 'Mi familia',
      kind: 'learn',
      phrases: ['u25-nannin', 'u25-yonin', 'u25-haha', 'u25-chichi'],
    },
    {
      id: 'u25-l2',
      title: 'Hermanos',
      kind: 'learn',
      phrases: ['u25-kyoudai', 'u25-ani', 'u25-imouto', 'u25-hitorikko'],
    },
    {
      id: 'u25-l3',
      title: 'La familia de los demás',
      kind: 'learn',
      phrases: ['u25-okaasan', 'u25-otousan', 'u25-oneesan', 'u25-nijuugo'],
    },
    {
      id: 'u25-l4',
      title: '¿Quién es?',
      kind: 'learn',
      phrases: ['u25-dare', 'u25-tomodachi', 'u25-yasashii'],
    },
    {
      id: 'u25-c',
      title: 'Fotos de familia',
      kind: 'conversation',
      conversation: {
        scene: 'Haruka, tu compañera de piso, ve en tu móvil una foto de tu familia y se pone a preguntar.',
        partner: { name: 'Haruka', avatar: '👩', voice: 'f' },
        turns: [], // el diálogo está en u25.text.ts
      },
    },
  ],
};
