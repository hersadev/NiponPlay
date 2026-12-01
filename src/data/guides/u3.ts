import type { GuideSection } from '../../types';

/** Guía de la línea u3: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'から (desde)',
    body: 'から indica el punto de origen. スペインからきました (vengo de España) es la forma natural de decir de dónde vienes.',
    examples: [{ jp: 'メキシコから きました。', ro: 'mekishiko kara kimashita.', es: 'Vengo de México.' }],
  },
  {
    title: 'じん (persona) y ご (idioma)',
    body: 'Detrás del nombre de un país, じん forma la nacionalidad y ご el idioma.',
    examples: [
      { jp: 'にほんじん / にほんご', ro: 'nihonjin / nihongo', es: 'japonés (persona) / japonés (idioma)' },
      { jp: 'スペインじん / スペインご', ro: 'supeinjin / supeingo', es: 'español (persona) / español (idioma)' },
    ],
  },
  {
    title: 'ね (¿verdad?): buscando complicidad',
    body: 'ね al final equivale a «¿verdad?» o «¿eh?». Suaviza la frase y hace partícipe al otro.',
  },
  {
    title: 'Modestia ante los cumplidos',
    body: 'Si te dicen que hablas bien, responder «sí» suena presuntuoso. Lo habitual es いいえ、まだまだです (no, aún me falta mucho).',
  },
];

export default guide;
