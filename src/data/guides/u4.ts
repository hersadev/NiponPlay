import type { GuideSection } from '../../types';

/** Guía de la línea u4: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Pedir: を ください (…, por favor)',
    body: 'Cosa + を ください = «(dame) cosa, por favor». を marca el objeto y se pronuncia «o».',
    examples: [{ jp: 'おちゃを ください。', ro: 'ocha o kudasai.', es: 'Un té, por favor.' }],
  },
  {
    title: 'これ, それ, あれ (esto, eso, aquello)',
    body: 'これ es «esto» (cerca de ti), それ «eso» (cerca del otro) y あれ «aquello» (lejos de los dos).',
  },
  {
    title: 'Precios',
    body: 'ひゃく = 100, せん = 1000. Algunos cambian de sonido: さんびゃく (300), ろっぴゃく (600), はっぴゃく (800). Detrás va えん (yen).',
    examples: [{ jp: 'ごひゃくえんです。', ro: 'gohyaku en desu.', es: 'Son 500 yenes.' }],
  },
  {
    title: 'Antes y después de comer',
    body: 'いただきます (lo recibo con gratitud) al empezar y ごちそうさまでした (gracias por la comida) al terminar. Se dicen siempre, también en casa.',
  },
];

export default guide;
