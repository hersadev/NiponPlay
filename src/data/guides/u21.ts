import type { GuideSection } from '../../types';

/** Guía de la línea u21: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Tu salvavidas',
    body: 'もういちど おねがいします (otra vez, por favor) y ゆっくり おねがいします (más despacio, por favor) te sacan de cualquier apuro. Nadie se molesta por oírlas: es mejor preguntar dos veces que asentir sin entender.',
  },
  {
    title: 'わかりません y わかりました',
    body: 'わかります es «entiendo». En negativo, わかりません: «no lo entiendo» (o «no lo sé»). En pasado, わかりました: «entendido», que también se usa como «de acuerdo».',
  },
  {
    title: '〜って なんですか',
    body: 'Repite la palabra que no conoces y añade って なんですか: «¿qué es…?». って marca la palabra de la que hablas, como unas comillas. Es coloquial pero educado de sobra.',
    examples: [{ jp: 'おまかせって なんですか。', ro: 'omakase tte nan desu ka.', es: '¿Qué es «omakase»?' }],
  },
  {
    title: '〜で: en qué idioma',
    body: 'で también marca el medio con el que haces algo, y un idioma es un medio: にほんごで (en japonés), えいごで (en inglés), スペインごで (en español).',
    examples: [{ jp: 'これは にほんごで なんと いいますか。', ro: 'kore wa nihongo de nan to iimasu ka.', es: '¿Cómo se dice esto en japonés?' }],
  },
  {
    title: 'Pedir un favor: 〜て もらえますか',
    body: 'Con la forma en て + もらえますか pides que alguien haga algo por ti: かいて もらえますか (¿me lo puede escribir?). Es más suave que 〜て ください. Cómo se forma la て lo verás en la guía de «Preguntar el camino».',
  },
];

export default guide;
