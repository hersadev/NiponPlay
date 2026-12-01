import type { GuideSection } from '../../types';

/** Guía de la línea u17: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Tarjetas IC',
    body: 'Suica, Pasmo, ICOCA… Se cargan con dinero (チャージ) en las máquinas de la estación y se pasan por el torno al entrar y al salir. Sirven en casi todo el país, en buses y en muchas tiendas.',
  },
  {
    title: 'Tipos de tren',
    body: 'かくえき (o ふつう) para en todas las estaciones; かいそく (rápido) y きゅうこう (expreso) se saltan algunas. Mira bien el cartel antes de subir: es la forma más fácil de pasarte de parada.',
  },
  {
    title: 'まで y で',
    body: 'まで marca hasta dónde: しんじゅくまで (hasta Shinjuku). で marca dónde pasa algo: どこで のりかえ？ (¿dónde se hace el transbordo?), つぎで おります (me bajo en la siguiente).',
    examples: [{ jp: 'しんじゅくまで いくらですか', ro: 'shinjuku made ikura desu ka', es: '¿Cuánto es hasta Shinjuku?' }],
  },
  {
    title: '〜たいです: querer hacer algo',
    body: 'Raíz del verbo en ます + たい: いきます → いきたいです (quiero ir), します → したいです (quiero hacer). Con です es educado; entre amigos, sin です.',
    examples: [{ jp: 'しんじゅくに いきたいです', ro: 'shinjuku ni ikitai desu', es: 'Quiero ir a Shinjuku' }],
  },
];

export default guide;
