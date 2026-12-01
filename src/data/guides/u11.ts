import type { GuideSection } from '../../types';

/** Guía de la línea u11: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Adjetivos い (i) y な (na)',
    body: 'Los adjetivos い acaban en い: たかい (alto), あおい (azul), さむい (frío). Los な no: しずか (tranquilo). Ojo: きれい (bonito) parece un adjetivo い, pero es な.',
    examples: [
      { jp: 'たかい やま', ro: 'takai yama', es: 'una montaña alta' },
      { jp: 'しずかな ところ', ro: 'shizuka na tokoro', es: 'un sitio tranquilo' },
    ],
  },
  {
    title: 'みえます (se ve)',
    body: 'Lo que se ve lleva が: ふじさんが みえます (se ve el monte Fuji). Es distinto de みます (miro), que es «mirar» a propósito.',
  },
  {
    title: '〜て います: lo que está pasando',
    body: 'Verbo en forma て + います describe algo en curso o un estado: ゆきが ふっています (está nevando), さくらが さいています (los cerezos están en flor).',
  },
  {
    title: 'ね (¿verdad?) para compartir la emoción',
    body: 'ね al final busca que el otro esté de acuerdo. Ante un paisaje, きれいですね (qué bonito, ¿verdad?) suena mucho más natural que きれいです (es bonito) a secas.',
  },
];

export default guide;
