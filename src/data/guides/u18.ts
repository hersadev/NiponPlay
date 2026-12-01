import type { GuideSection } from '../../types';

/** Guía de la línea u18: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: '〜が いたいです (me duele…)',
    body: 'Parte del cuerpo + が いたいです. Con amigos, sin です: あたま いたい.',
    examples: [
      { jp: 'あたまが いたいです', ro: 'atama ga itai desu', es: 'Me duele la cabeza' },
      { jp: 'のどが いたいです', ro: 'nodo ga itai desu', es: 'Me duele la garganta' },
    ],
  },
  {
    title: 'Urgencias: 119 y 110',
    body: 'El 119 es para ambulancias y bomberos, y el 110 para la policía. Las dos llamadas son gratuitas, y en muchas ciudades hay atención en inglés.',
  },
  {
    title: 'Medicinas en Japón',
    body: 'Algunos medicamentos que se compran sin receta en otros países están prohibidos o limitados en Japón (por ejemplo, ciertos antigripales con pseudoefedrina). Si tomas algo a diario, revísalo antes de viajar.',
  },
  {
    title: 'いつから (¿desde cuándo?)',
    body: 'いつ es «cuándo» y から, «desde». Respuestas típicas: きのうから (desde ayer), けさから (desde esta mañana), みっかまえから (desde hace tres días).',
  },
];

export default guide;
