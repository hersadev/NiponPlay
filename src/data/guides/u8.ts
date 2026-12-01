import type { GuideSection } from '../../types';

/** Guía de la línea u8: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Vocabulario otaku',
    body: 'Muchas palabras vienen del inglés y se escriben en katakana: キャラ (personaje), フィギュア (figura), コスプレ (cosplay). Otras son muy japonesas: おし (tu favorito), げんていばん (edición limitada), うりきれ (agotado).',
    examples: [{ jp: 'わたしの おしは この キャラです。', ro: 'watashi no oshi wa kono kyara desu.', es: 'Mi favorito es este personaje.' }],
  },
  {
    title: 'Pedir permiso: 〜ても いいですか (¿puedo…?)',
    body: 'Verbo en forma て + も いいですか = «¿puedo…?». Para decir que sí: はい、いいですよ (sí, claro).',
    examples: [{ jp: 'しゃしんを とっても いいですか。', ro: 'shashin o tottemo ii desu ka.', es: '¿Puedo hacer una foto?' }],
  },
  {
    title: 'を + verbo',
    body: 'を marca lo que lees, ves o compras: まんがを よみます (leo manga), アニメを みます (veo anime).',
  },
  {
    title: 'この (este)',
    body: 'この va siempre delante de un nombre: このキャラ (este personaje), このアニメ (este anime), このフィギュア (esta figura). Si no hay nombre detrás, usa これ (esto).',
  },
];

export default guide;
