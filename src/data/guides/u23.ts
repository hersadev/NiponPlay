import type { GuideSection } from '../../types';

/** Guía de la línea u23: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Lo que verás en carteles y pantallas',
    body: 'No hace falta saber leer kanji para reconocer estas palabras: 地震 (じしん, terremoto), 避難所 (ひなんじょ, refugio), 避難場所 (ひなんばしょ, punto de reunión al aire libre), 津波 (つなみ, tsunami), 遅延 (ちえん, retraso), 運休 (うんきゅう, no circula), 見合わせ (みあわせ, parado de momento), 交番 (こうばん, puesto de policía) y 忘れ物 (わすれもの, objetos olvidados).',
  },
  {
    title: 'Perder u olvidar: なくしました / わすれました',
    body: 'なくしました es que no sabes dónde está; わすれました, que sabes dónde lo has dejado. Las dos van con を y en pasado (ました): ya ha pasado.',
    examples: [
      { jp: 'さいふを なくしました。', ro: 'saifu o nakushimashita.', es: 'He perdido la cartera.' },
      { jp: 'でんしゃに かさを わすれました。', ro: 'densha ni kasa o wasuremashita.', es: 'Me he dejado el paraguas en el tren.' },
    ],
  },
  {
    title: 'Lo que está pasando: 〜て います',
    body: 'Verbo en forma て + います describe algo que está pasando ahora o un estado que dura. Lo oirás en todos los avisos.',
    examples: [
      { jp: 'でんしゃが おくれて います。', ro: 'densha ga okurete imasu.', es: 'El tren va con retraso.' },
      { jp: 'ゆれて います。', ro: 'yurete imasu.', es: 'Está temblando.' },
    ],
  },
  {
    title: 'Avisos con 〜て ください',
    body: 'Por megafonía, las instrucciones llegan con 〜て ください: あたまを まもって ください (protéjanse la cabeza), たかい ところに にげて ください (huyan a un lugar alto). Si no entiendes un aviso, haz lo que hagan los demás.',
  },
  {
    title: 'Si tiembla',
    body: 'Agáchate debajo de una mesa y protégete la cabeza, aléjate de las ventanas y no salgas corriendo a la calle. Cuando pare, sigue a la gente hacia el ひなんじょ. La app oficial «Safety tips» de la Agencia de Turismo de Japón da los avisos en inglés.',
  },
];

export default guide;
