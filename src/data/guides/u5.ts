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
    title: 'Tu salvavidas',
    body: 'もういちど おねがいします (otra vez, por favor) y ゆっくり おねがいします (más despacio, por favor) te sacan de cualquier apuro. Nadie se molesta por oírlas.',
  },
];

export default guide;
