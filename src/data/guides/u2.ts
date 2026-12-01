import type { GuideSection } from '../../types';

/** Guía de la línea u2: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'A は B です (A es B)',
    body: 'La frase básica: «A es B». は marca de qué hablas (el tema) y です cierra la frase de forma educada.',
    examples: [{ jp: 'わたしは がくせいです。', ro: 'watashi wa gakusei desu.', es: 'Soy estudiante.' }],
  },
  {
    title: 'Negar con じゃありません (no es)',
    body: 'Para decir «no es», cambia です por じゃありません.',
    examples: [{ jp: 'がくせいじゃありません。', ro: 'gakusei ja arimasen.', es: 'No soy estudiante.' }],
  },
  {
    title: 'さん (señor/a), solo para los demás',
    body: 'Añade さん al nombre o apellido de otra persona para hablar con respeto. Nunca lo uses con tu propio nombre.',
  },
  {
    title: 'Sobra el «yo»',
    body: 'Si el contexto está claro, el sujeto se omite: たなかです (soy Tanaka) basta para presentarte. Repetir わたし (yo) en cada frase suena forzado.',
  },
];

export default guide;
