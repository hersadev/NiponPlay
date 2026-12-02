import type { GuideSection } from '../../types';

/** Guía de la línea u24: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'El «no» japonés',
    body: 'En Japón casi nunca se dice いいえ a una invitación: suena brusco. Lo normal es agradecer, dejar la frase a medias y, si te apetece, proponer otro día. El otro entiende el «no» sin que lo digas.',
  },
  {
    title: 'ちょっと… (la frase a medias)',
    body: 'ちょっと significa «un poco», pero detrás de un tema y seguido de un silencio quiere decir «no me va bien». No hace falta dar el motivo.',
    examples: [
      { jp: 'きょうは ちょっと…', ro: 'kyou wa chotto…', es: 'Hoy no me va bien.' },
      { jp: 'カラオケは ちょっと にがてで…', ro: 'karaoke wa chotto nigate de…', es: 'El karaoke no es lo mío.' },
    ],
  },
  {
    title: 'Gracias por…: 〜て くれて ありがとう',
    body: 'Verbo en forma て + くれて ありがとう agradece algo que alguien ha hecho por ti: さそって くれて ありがとう (gracias por invitarme), きて くれて ありがとう (gracias por venir).',
  },
  {
    title: 'Me habría gustado: 〜たかった',
    body: '〜たい (quiero…) funciona como un adjetivo en い, así que su pasado es 〜たかった: いきたい → いきたかった. Dicho después de rechazar un plan, deja claro que te apetecía.',
  },
  {
    title: '¿«Otra vez será» o «nunca»?',
    body: 'また こんど puede ser sincero o un «no» educado. Para saberlo, fíjate en si te proponen otra fecha (らいしゅうは どうですか). Y si te dicen それは ちょっと むずかしいですね, entiéndelo como un «no» y no insistas.',
  },
];

export default guide;
