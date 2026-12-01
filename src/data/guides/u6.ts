import type { GuideSection } from '../../types';

/** Guía de la línea u6: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'が すき です (me gusta)',
    body: 'Lo que te gusta + が すき です. Para «me encanta», だいすき.',
    examples: [{ jp: 'すしが すきです。', ro: 'sushi ga suki desu.', es: 'Me gusta el sushi.' }],
  },
  {
    title: 'は para contrastar',
    body: 'En negativas se suele cambiar が por は, que marca contraste: «el natto (a diferencia de otras cosas) no tanto». あまり + negativo = «no mucho».',
    examples: [{ jp: 'なっとうは あまり すきじゃありません。', ro: 'nattou wa amari suki ja arimasen.', es: 'El natto no me gusta mucho.' }],
  },
  {
    title: 'も (también)',
    body: 'も sustituye a は o が y significa «también». わたしもです = «yo también».',
  },
  {
    title: 'Invitar con 〜ませんか (¿por qué no…?)',
    body: 'Preguntar en negativo («¿no vamos…?») es la forma educada de proponer un plan. Para aceptar con entusiasmo: はい、ぜひ (¡sí, claro!).',
  },
];

export default guide;
