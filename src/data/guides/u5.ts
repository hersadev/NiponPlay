import type { GuideSection } from '../../types';

/** Guía de la línea u5: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'どこ (¿dónde?)',
    body: 'Lugar + は どこ ですか = «¿dónde está…?». Para responder sirven ここ (aquí), そこ (ahí) y あそこ (allí).',
    examples: [{ jp: 'トイレは どこですか。', ro: 'toire wa doko desu ka.', es: '¿Dónde está el baño?' }],
  },
  {
    title: 'Pedir algo: 〜て ください (…, por favor)',
    body: 'La forma en て + ください convierte un verbo en una petición educada: まがって ください (gire), いって ください (vaya).',
  },
  {
    title: 'Cómo se forma la て (1): mira la sílaba antes de ます',
    body: 'Parte de la forma en ます que ya conoces: quita ます y fíjate en la sílaba que queda al final. い, ち o り → って. み, び o に → んで. き → いて. ぎ → いで. し → して. Hay una sola excepción: いきます (ir) → いって.',
    examples: [
      { jp: 'まがります → まがって', ro: 'magarimasu → magatte', es: 'girar' },
      { jp: 'まちます → まって', ro: 'machimasu → matte', es: 'esperar' },
      { jp: 'のみます → のんで', ro: 'nomimasu → nonde', es: 'beber' },
      { jp: 'かきます → かいて', ro: 'kakimasu → kaite', es: 'escribir' },
      { jp: 'いそぎます → いそいで', ro: 'isogimasu → isoide', es: 'darse prisa' },
      { jp: 'はなします → はなして', ro: 'hanashimasu → hanashite', es: 'hablar' },
      { jp: 'いきます → いって', ro: 'ikimasu → itte', es: 'ir (la excepción)' },
    ],
  },
  {
    title: 'Cómo se forma la て (2): los verbos en る y los irregulares',
    body: 'Otros verbos solo cambian ます por て. Casi todos tienen una sílaba en «e» antes de ます (たべます, おしえます), pero algunos la tienen en «i», como みます (ver) y おきます (levantarse): esos hay que aprenderlos. Los irregulares son dos: します (hacer) y きます (venir). Son los tres grupos que verás con la forma de diccionario en la línea «Verbos: forma simple».',
    examples: [
      { jp: 'たべます → たべて', ro: 'tabemasu → tabete', es: 'comer' },
      { jp: 'おしえます → おしえて', ro: 'oshiemasu → oshiete', es: 'enseñar, decir' },
      { jp: 'みます → みて', ro: 'mimasu → mite', es: 'ver' },
      { jp: 'します → して', ro: 'shimasu → shite', es: 'hacer' },
      { jp: 'きます → きて', ro: 'kimasu → kite', es: 'venir (pero かきます → かいて)' },
    ],
  },
  {
    title: 'Para qué sirve la て',
    body: 'Merece la pena aprenderla bien, porque es la base de muchas estructuras: pedir (まって ください, espere), pedir un favor (かいて もらえますか, ¿me lo puede escribir?), pedir permiso (〜ても いいですか), contar lo que está pasando (〜て います) y disculparte por algo (おくれて すみません, perdón por llegar tarde). Las irás viendo en las próximas líneas.',
  },
  {
    title: 'Izquierda, derecha, recto',
    body: 'みぎ = derecha, ひだり = izquierda, まっすぐ = recto. に marca hacia dónde giras.',
  },
  {
    title: 'Si te pierdes',
    body: 'みちに まよいました (me he perdido) usa el pasado en ました: まよいます → まよいました. Y si no entiendes las indicaciones, tira de lo que aprendiste en «Cuando no entiendes»: もういちど, ゆっくり, かいて もらえますか.',
    examples: [{ jp: 'すみません、ここは どこですか。', ro: 'sumimasen, koko wa doko desu ka.', es: 'Perdone, ¿dónde estoy?' }],
  },
];

export default guide;
