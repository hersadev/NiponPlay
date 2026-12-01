import type { GuideSection } from '../../types';

/** Guía de la línea u12: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Dos registros: です/ます y タメ口 (informal)',
    body: 'Con amigos, familia y gente de tu edad con la que tienes confianza se habla en タメ口 (tameguchi): sin です ni ます. Con profesores, jefes, clientes o desconocidos, siempre en educado. Si dudas, educado: pasarse de educado no ofende; quedarse corto, sí.',
    examples: [
      { jp: 'いいですか → いい？', ro: 'ii desu ka → ii?', es: '¿Puedo? (educado → informal)' },
      { jp: 'はい、そうです → うん、そうだよ', ro: 'hai, sou desu → un, sou da yo', es: 'Sí, eso es' },
      { jp: 'げんきですか → げんき？', ro: 'genki desu ka → genki?', es: '¿Qué tal estás?' },
    ],
  },
  {
    title: 'だ, la forma simple de です',
    body: 'Detrás de un sustantivo o de un adjetivo en な, です pasa a ser だ. En preguntas, se quita del todo: ひま？ (¿estás libre?). Detrás de un adjetivo en い, です desaparece sin más: いい, やばい.',
    examples: [{ jp: 'げんきだよ', ro: 'genki da yo', es: 'Estoy bien' }],
  },
  {
    title: 'Preguntas sin か',
    body: 'En informal, か al final suena brusco. La pregunta se hace subiendo la entonación: げんき？, いい？, マジで？',
  },
  {
    title: 'よ y ね al final',
    body: 'よ informa de algo que el otro no sabe o le da seguridad («te lo digo yo»). ね busca que el otro esté de acuerdo («¿verdad?»). En informal se usan muchísimo: いいよ, またね.',
    examples: [
      { jp: 'ちがうよ', ro: 'chigau yo', es: 'Que no, que no es así' },
      { jp: 'またね', ro: 'mata ne', es: '¡Nos vemos!, ¿eh?' },
    ],
  },
  {
    title: 'Jerga: cuándo sí y cuándo no',
    body: 'やばい, マジで y うける son muy de amigos y de redes. Úsalas con gente de confianza; en clase, en el trabajo o con alguien mayor que no conoces, suenan maleducadas.',
  },
  {
    title: '〜てる: している al hablar',
    body: 'En conversación, la い de 〜ている se pierde: している → してる, みている → みてる. Es la misma forma de «estar haciendo» de la línea de paisajes, solo que más rápida.',
    examples: [{ jp: 'いま なに してる？', ro: 'ima nani shiteru?', es: '¿Qué haces ahora?' }],
  },
];

export default guide;
