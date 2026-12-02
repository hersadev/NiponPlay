import type { GuideSection } from '../../types';

/** Guía de la línea u27: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Adjetivos en い: negar',
    body: 'La い final pasa a く y se añade ない: たかい (caro) → たかくない (no es caro). Con です detrás suena educado: たかくないです. También se oye たかくありません, algo más formal. Ojo con いい (bueno): su negativa es よくない.',
    examples: [
      { jp: 'たかい → たかくないです', ro: 'takai → takakunai desu', es: 'caro → no es caro' },
      { jp: 'さむい → さむくないです', ro: 'samui → samukunai desu', es: 'frío → no hace frío' },
      { jp: 'いい → よくないです', ro: 'ii → yokunai desu', es: 'bueno → no es bueno' },
    ],
  },
  {
    title: 'Adjetivos en な: negar',
    body: 'No cambian: se añade じゃないです (o じゃありません). Funcionan igual que los sustantivos. きれい, ゆうめい y きらい acaban en い, pero son adjetivos en な: きれいじゃないです.',
    examples: [
      { jp: 'しずか → しずかじゃないです', ro: 'shizuka → shizuka janai desu', es: 'tranquilo → no es tranquilo' },
      { jp: 'ひま → ひまじゃないです', ro: 'hima → hima janai desu', es: 'libre → no estoy libre' },
    ],
  },
  {
    title: 'En pasado: 〜かった y 〜でした',
    body: 'Adjetivos en い: la い pasa a かった, y la negativa くない pasa a くなかった. Adjetivos en な: です pasa a でした, y じゃないです a じゃなかったです. いい también es irregular aquí: よかった (estuvo bien).',
    examples: [
      { jp: 'おいしかったです', ro: 'oishikatta desu', es: 'Estaba rico' },
      { jp: 'たかくなかったです', ro: 'takakunakatta desu', es: 'No era caro' },
      { jp: 'きれいでした', ro: 'kirei deshita', es: 'Era bonito' },
      { jp: 'よかったです', ro: 'yokatta desu', es: 'Estuvo bien' },
    ],
  },
  {
    title: 'Comparar dos cosas: より y の ほうが',
    body: 'A は B より + adjetivo = «A es más … que B». El adjetivo no cambia. Para preguntar entre dos: A と B と どちらが 〜ですか. Y para responder, lo elegido + の ほうが.',
    examples: [
      { jp: 'とうきょうは おおさかより おおきいです。', ro: 'toukyou wa oosaka yori ookii desu.', es: 'Tokio es más grande que Osaka.' },
      { jp: 'いぬと ねこと どちらが すきですか。', ro: 'inu to neko to dochira ga suki desu ka.', es: '¿Qué te gustan más, los perros o los gatos?' },
      { jp: 'ねこの ほうが すきです。', ro: 'neko no hou ga suki desu.', es: 'Prefiero los gatos.' },
    ],
  },
  {
    title: 'El que más: いちばん',
    body: 'いちばん (número uno) delante de un adjetivo es «el más». Para preguntar entre muchas cosas se usa なにが, どこが o だれが + いちばん.',
    examples: [
      { jp: 'なにが いちばん すきですか。', ro: 'nani ga ichiban suki desu ka.', es: '¿Qué es lo que más te gusta?' },
      { jp: 'ふじさんが いちばん たかいです。', ro: 'fujisan ga ichiban takai desu.', es: 'El monte Fuji es el más alto.' },
    ],
  },
];

export default guide;
