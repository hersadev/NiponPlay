import type { GuideSection } from '../../types';

/** Guía de la línea u7: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Las horas: 〜じ (… en punto)',
    body: 'Número + じ. Ojo con tres irregulares: よじ (4), しちじ (7) y くじ (9). Para «y media», añade はん (media).',
    examples: [
      { jp: 'いちじ・にじ・さんじ・よじ', ro: 'ichiji, niji, sanji, yoji', es: 'la una, las dos, las tres, las cuatro' },
      { jp: 'じゅうじはん', ro: 'juuji han', es: 'las diez y media' },
    ],
  },
  {
    title: 'に (a, en) para el momento',
    body: 'に marca cuándo pasa algo con horas y días concretos: じゅうじに (a las diez), どようびに (el sábado).',
  },
  {
    title: 'で (en) para el lugar de una acción',
    body: 'で indica dónde ocurre algo: えきで あいましょう = «quedemos (nos vemos) en la estación».',
  },
  {
    title: 'Proponer con 〜ましょう (hagamos…)',
    body: 'Cambiar ます (la terminación educada) por ましょう equivale a «hagamos…». Con か al final se vuelve una pregunta abierta: なんじに あいましょうか (¿a qué hora quedamos?).',
  },
];

export default guide;
