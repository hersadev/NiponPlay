import type { GuideSection } from '../../types';

/** Guía de la línea u20: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'El japonés de las tiendas',
    body: 'Los dependientes hablan con un japonés muy educado (けいご) y muy rápido, siempre con las mismas frases. No hace falta que lo hables así: basta con reconocerlas al oírlas y contestar con はい、おねがいします o いいえ、だいじょうぶです.',
  },
  {
    title: 'お y ご: el prefijo de cortesía',
    body: 'Delante de muchas palabras se pone お o ご para hablar con respeto: おはし (palillos), おしはらい (el pago), ごりよう (el uso). Por lo general, お va con palabras japonesas y ご con las de origen chino.',
    examples: [{ jp: 'ふくろは ごりようですか', ro: 'fukuro wa goriyou desu ka', es: '¿Quiere bolsa?' }],
  },
  {
    title: 'Ofrecer con 〜ますか',
    body: 'Una pregunta en ます suele ser una oferta: あたためますか (¿se lo caliento?), おつけしますか (¿se lo pongo?). おつけします es la forma humilde de つけます (poner, añadir): el dependiente se rebaja para hacerte el favor.',
  },
  {
    title: 'Decir que no sin sonar brusco',
    body: 'いいえ、だいじょうぶです es la forma más amable de rechazar algo: «no hace falta». けっこうです también vale, pero suena más seco. Ojo: si te preguntan «レシートは だいじょうぶですか», te están preguntando si puedes pasar sin el tique, y はい、だいじょうぶです quiere decir que no lo quieres.',
  },
  {
    title: 'Pagar: おあずかりします y おかえし',
    body: 'Al coger tu dinero, el dependiente dice cuánto le das (せんえん おあずかりします, «recibo 1000 yenes») y luego el cambio (〜えんの おかえしです). Si pagas el importe justo, oirás ちょうど おあずかりします.',
  },
];

export default guide;
