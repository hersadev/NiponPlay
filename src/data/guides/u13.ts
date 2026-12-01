import type { GuideSection } from '../../types';

/** Guía de la línea u13: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'La forma simple: ます sin cortesía',
    body: 'Cada verbo tiene una forma educada (たべます) y otra simple (たべる). La simple es la del diccionario, la de los amigos y la que vas a oír en series y manga. Significa lo mismo; solo cambia el tono.',
    examples: [
      { jp: 'たべます → たべる', ro: 'tabemasu → taberu', es: 'comer' },
      { jp: 'いきます → いく', ro: 'ikimasu → iku', es: 'ir' },
      { jp: 'します → する', ro: 'shimasu → suru', es: 'hacer' },
    ],
  },
  {
    title: 'Tres grupos de verbos',
    body: 'Verbos en る (たべる, みる, ねる): la raíz no cambia. Verbos en う (いく, わかる, おわる): cambia la última sílaba. Irregulares: solo する (hacer) y くる (venir). Ojo: algunos verbos en う también acaban en る, como わかる.',
  },
  {
    title: 'Negativa: 〜ない',
    body: 'En verbos en る, se quita る y se pone ない. En verbos en う, la u final pasa a a: いく → いかない, わかる → わからない. Los irregulares: する → しない, くる → こない.',
    examples: [
      { jp: 'たべる → たべない', ro: 'taberu → tabenai', es: 'no comer' },
      { jp: 'わかる → わからない', ro: 'wakaru → wakaranai', es: 'no entender' },
    ],
  },
  {
    title: 'Pasado: 〜た',
    body: 'En verbos en る, se quita る y se pone た. En los verbos en う cambia según la última sílaba (おわる → おわった). Hay que aprenderse いく → いった, porque es irregular. する → した, くる → きた.',
    examples: [
      { jp: 'みる → みた', ro: 'miru → mita', es: 'vi' },
      { jp: 'いく → いった', ro: 'iku → itta', es: 'fui' },
    ],
  },
  {
    title: 'Pasado negativo: 〜なかった',
    body: 'Se parte de la negativa y ない pasa a ser なかった: みない → みなかった (no vi), いかない → いかなかった (no fui).',
  },
  {
    title: 'Adjetivos en い: también en pasado',
    body: 'La い final pasa a かった: たのしい → たのしかった (fue divertido), さむい → さむかった (hizo frío). La excepción es いい → よかった.',
    examples: [{ jp: 'すごく たのしかった', ro: 'sugoku tanoshikatta', es: 'Me lo pasé genial' }],
  },
];

export default guide;
