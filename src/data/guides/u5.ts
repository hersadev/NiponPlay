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
