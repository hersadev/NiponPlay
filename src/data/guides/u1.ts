import type { GuideSection } from '../../types';

/** Guía de la línea u1: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Formal e informal',
    body: 'Muchas expresiones tienen una forma corta para amigos y familia, y una forma educada con ございます o なさい (terminaciones de cortesía). Con desconocidos usa siempre la larga.',
    examples: [
      { jp: 'おはよう / おはようございます', ro: 'ohayou / ohayou gozaimasu', es: 'Buenos días (informal / educado)' },
      { jp: 'ありがとう / ありがとうございます', ro: 'arigatou / arigatou gozaimasu', es: 'Gracias (informal / educado)' },
    ],
  },
  {
    title: 'La は que suena «wa»',
    body: 'En こんにちは (hola) y こんばんは (buenas noches) la última letra es は (ha), pero se pronuncia «wa»: es la partícula de tema, que verás en casi todas las frases.',
  },
  {
    title: 'すみません (perdone), la palabra comodín',
    body: 'Sirve para disculparte, para llamar la atención de alguien («¡perdone!») y para agradecer algo que le ha supuesto una molestia a otra persona.',
  },
  {
    title: 'Preguntas con か (¿…?)',
    body: 'Añadir か al final convierte una frase en pregunta. En japonés escrito se suele cerrar con 。 (el punto japonés) en lugar de «?».',
    examples: [{ jp: 'おげんきですか。', ro: 'ogenki desu ka.', es: '¿Qué tal estás?' }],
  },
];

export default guide;
