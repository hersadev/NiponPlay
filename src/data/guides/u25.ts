import type { GuideSection } from '../../types';

/** Guía de la línea u25: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Mi familia y la tuya',
    body: 'Hay dos juegos de palabras. Para tu propia familia, cuando hablas con otros, las humildes: はは (madre), ちち (padre), あに / あね (hermano / hermana mayor), おとうと / いもうと (hermano / hermana menor), かぞく (familia). Para la familia de los demás, las respetuosas: おかあさん, おとうさん, おにいさん, おねえさん, おとうとさん, いもうとさん, ごかぞく.',
    examples: [
      { jp: 'ははは せんせいです。', ro: 'haha wa sensei desu.', es: 'Mi madre es profesora.' },
      { jp: 'おかあさんは おげんきですか。', ro: 'okaasan wa ogenki desu ka.', es: '¿Qué tal está tu madre?' },
    ],
  },
  {
    title: 'En casa, おかあさん',
    body: 'Dentro de la familia se usan las palabras respetuosas para llamarse: un niño llama おかあさん a su madre y おにいさん (o おにいちゃん) a su hermano mayor. Las humildes son solo para hablar de los tuyos con gente de fuera.',
  },
  {
    title: 'Mayor o menor',
    body: 'En japonés no hay «hermano» a secas: siempre se dice si es mayor (あに, あね) o menor (おとうと, いもうと). きょうだい es «hermanos» en general.',
  },
  {
    title: 'Contar personas y decir que hay alguien: います',
    body: 'ひとり (1), ふたり (2) y desde ahí número + にん: さんにん, よにん, ごにん… Para personas y animales se usa います; para cosas, あります.',
    examples: [{ jp: 'あにが ひとり います。', ro: 'ani ga hitori imasu.', es: 'Tengo un hermano mayor.' }],
  },
  {
    title: 'La edad: 〜さい',
    body: 'Número + さい: にじゅうごさい (25 años). Cambian algunos: いっさい (1), はっさい (8), じゅっさい (10), y los 20 se dicen はたち. Para preguntar, なんさいですか, aunque a un adulto mejor no se le pregunta.',
  },
];

export default guide;
