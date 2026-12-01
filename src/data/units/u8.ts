import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u8.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u8: Unit = {
  id: 'u8',
  title: 'El mundo otaku',
  titleJp: 'オタクの せかい',
  description: 'Habla de manga y anime, compra en Akihabara y pide fotos a cosplayers.',
  color: '#ae3ec9',
  n5: ['を + verbo', '〜ても いいですか (pedir permiso)', 'この・その・あの', 'だれ (¿quién?)', 'の (posesión)'],
  phrases: [], // las frases están en u8.text.ts
  lessons: [
    {
      id: 'u8-l1',
      title: 'Manga y anime',
      kind: 'learn',
      phrases: ['u8-manga', 'u8-mainichi', 'u8-nihongode'],
    },
    {
      id: 'u8-l2',
      title: 'Tu favorito',
      kind: 'learn',
      phrases: ['u8-kyara', 'u8-oshi', 'u8-osusume', 'u8-kono'],
    },
    {
      id: 'u8-l3',
      title: 'De compras en Akihabara',
      kind: 'learn',
      phrases: ['u8-figyua', 'u8-genteiban', 'u8-urikire'],
    },
    {
      id: 'u8-l4',
      title: 'Fotos y cosplay',
      kind: 'learn',
      phrases: ['u8-kosupure', 'u8-shashin', 'u8-iidesuyo', 'u8-chotto'],
    },
    {
      id: 'u8-c',
      title: 'En una convención',
      kind: 'conversation',
      conversation: {
        scene: 'En una convención de anime ves a Haru con un cosplay espectacular.',
        partner: { name: 'Haru', avatar: '🧝‍♀️', voice: 'f' },
        turns: [], // el diálogo está en u8.text.ts
      },
    },
  ],
};
