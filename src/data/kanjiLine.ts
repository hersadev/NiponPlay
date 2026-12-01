import type { KanjiInfo } from '../types';

/**
 * Línea de kanji del JLPT N5: opcional y en paralelo a la ruta, como las de kana.
 *
 * Cada estación presenta unos kanji y trae palabras que solo usan los kanji de esa
 * estación y de las anteriores (el resto, en kana). `npm run verify` lo comprueba,
 * y también que la lectura en kana coincida con el romaji.
 */

export interface KanjiWord {
  /** Cómo se escribe: 日本, 食べる. */
  jp: string;
  /** Lectura en hiragana. */
  kana: string;
  ro: string;
  es: string;
}

export interface KanjiLesson {
  id: string;
  title: string;
  chars: Omit<KanjiInfo, 'example'>[];
  note?: string;
  words: KanjiWord[];
}

/** Kanji: k('日', 'día, sol', 'ニチ・ジツ', 'ひ・か'). */
const k = (jp: string, es: string, on: string, kun: string) => ({ jp, es, on, kun });

/** Palabras: '日本|にほん|nihon|Japón, 本|ほん|hon|libro'. */
const words = (src: string): KanjiWord[] =>
  src.split(',').map((w) => {
    const [jp, kana, ro, es] = w.trim().split('|');
    return { jp, kana, ro, es };
  });

const LESSONS: KanjiLesson[] = [
  {
    id: 'kj1',
    title: 'Números del 1 al 10',
    chars: [
      k('一', 'uno', 'イチ・イツ', 'ひと(つ)'),
      k('二', 'dos', 'ニ', 'ふた(つ)'),
      k('三', 'tres', 'サン', 'みっ(つ)'),
      k('四', 'cuatro', 'シ', 'よん・よっ(つ)'),
      k('五', 'cinco', 'ゴ', 'いつ(つ)'),
      k('六', 'seis', 'ロク', 'むっ(つ)'),
      k('七', 'siete', 'シチ', 'なな(つ)'),
      k('八', 'ocho', 'ハチ', 'やっ(つ)'),
      k('九', 'nueve', 'キュウ・ク', 'ここの(つ)'),
      k('十', 'diez', 'ジュウ', 'とお'),
    ],
    note: 'Cada kanji tiene lecturas on (de origen chino, en katakana) y kun (japonesas, en hiragana). Para contar se usa la on; para contar cosas, la kun con つ: 一つ (ひとつ).',
    words: words('一つ|ひとつ|hitotsu|una cosa, 二つ|ふたつ|futatsu|dos cosas, 七つ|ななつ|nanatsu|siete cosas, 十一|じゅういち|juuichi|once, 二十|にじゅう|nijuu|veinte, 三十|さんじゅう|sanjuu|treinta, 四十|よんじゅう|yonjuu|cuarenta, 五十|ごじゅう|gojuu|cincuenta, 六十|ろくじゅう|rokujuu|sesenta, 八十|はちじゅう|hachijuu|ochenta, 九十|きゅうじゅう|kyuujuu|noventa'),
  },
  {
    id: 'kj2',
    title: 'Los días de la semana',
    chars: [
      k('日', 'día, sol', 'ニチ・ジツ', 'ひ・か'),
      k('月', 'luna, mes', 'ゲツ・ガツ', 'つき'),
      k('火', 'fuego', 'カ', 'ひ'),
      k('水', 'agua', 'スイ', 'みず'),
      k('木', 'árbol', 'モク・ボク', 'き'),
      k('金', 'oro, dinero', 'キン・コン', 'かね'),
      k('土', 'tierra', 'ド・ト', 'つち'),
    ],
    note: 'Cada día de la semana lleva uno: 月 (lunes, la luna), 火 (martes, el fuego), 水 (miércoles, el agua), 木 (jueves, el árbol), 金 (viernes, el oro), 土 (sábado, la tierra) y 日 (domingo, el sol).',
    words: words('水|みず|mizu|agua, 木|き|ki|árbol, 火|ひ|hi|fuego, お金|おかね|okane|dinero, 一月|いちがつ|ichigatsu|enero, 八月|はちがつ|hachigatsu|agosto, 三日|みっか|mikka|el día tres, 土日|どにち|donichi|el fin de semana'),
  },
  {
    id: 'kj3',
    title: 'Dinero y horas',
    chars: [
      k('百', 'cien', 'ヒャク', ''),
      k('千', 'mil', 'セン', 'ち'),
      k('万', 'diez mil', 'マン・バン', ''),
      k('円', 'yen; círculo', 'エン', 'まる(い)'),
      k('年', 'año', 'ネン', 'とし'),
      k('時', 'hora, momento', 'ジ', 'とき'),
      k('分', 'minuto; parte', 'フン・ブン', 'わ(かる)'),
      k('半', 'mitad, y media', 'ハン', 'なか(ば)'),
    ],
    note: '万 es una unidad propia: 10 000 es 一万 («un diez mil»), así que las cantidades grandes se cuentan de diez mil en diez mil.',
    words: words('五百円|ごひゃくえん|gohyakuen|500 yenes, 三千|さんぜん|sanzen|tres mil, 一万|いちまん|ichiman|diez mil, 三時|さんじ|sanji|las tres, 九時半|くじはん|kujihan|las nueve y media, 十分|じゅっぷん|juppun|diez minutos, 一年|いちねん|ichinen|un año'),
  },
  {
    id: 'kj4',
    title: 'Personas',
    chars: [
      k('人', 'persona', 'ジン・ニン', 'ひと'),
      k('男', 'hombre', 'ダン・ナン', 'おとこ'),
      k('女', 'mujer', 'ジョ・ニョ', 'おんな'),
      k('子', 'niño, niña', 'シ・ス', 'こ'),
      k('父', 'padre', 'フ', 'ちち'),
      k('母', 'madre', 'ボ', 'はは'),
      k('友', 'amigo, amiga', 'ユウ', 'とも'),
      k('先', 'el que va primero', 'セン', 'さき'),
    ],
    note: 'Para tu familia y la de los demás hay palabras distintas: 父 (ちち) es «mi padre»; el padre de otra persona es おとうさん.',
    words: words('人|ひと|hito|persona, 女の子|おんなのこ|onnanoko|chica, 男の子|おとこのこ|otokonoko|chico, 三人|さんにん|sannin|tres personas, 友だち|ともだち|tomodachi|amigo/a, 先月|せんげつ|sengetsu|el mes pasado, 父|ちち|chichi|mi padre, 母|はは|haha|mi madre'),
  },
  {
    id: 'kj5',
    title: 'Estudiar',
    chars: [
      k('生', 'vida, nacer', 'セイ・ショウ', 'い(きる)・う(まれる)'),
      k('学', 'estudiar', 'ガク', 'まな(ぶ)'),
      k('校', 'escuela', 'コウ', ''),
      k('本', 'libro; origen', 'ホン', 'もと'),
      k('語', 'idioma, palabra', 'ゴ', 'かた(る)'),
      k('名', 'nombre', 'メイ・ミョウ', 'な'),
      k('前', 'delante', 'ゼン', 'まえ'),
      k('何', '¿qué?', 'カ', 'なに・なん'),
    ],
    note: '日本 (Japón) es «el origen del sol»: 日 (sol) + 本 (origen). Por eso se le llama el país del sol naciente.',
    words: words('先生|せんせい|sensei|profesor/a, 学生|がくせい|gakusei|estudiante, 学校|がっこう|gakkou|escuela, 日本|にほん|nihon|Japón, 日本語|にほんご|nihongo|japonés (idioma), 本|ほん|hon|libro, 名前|なまえ|namae|nombre, 何|なに|nani|¿qué?'),
  },
  {
    id: 'kj6',
    title: '¿Dónde está?',
    chars: [
      k('上', 'arriba', 'ジョウ', 'うえ・あ(がる)'),
      k('下', 'abajo', 'カ・ゲ', 'した・さ(がる)'),
      k('中', 'dentro, centro', 'チュウ', 'なか'),
      k('外', 'fuera', 'ガイ', 'そと'),
      k('左', 'izquierda', 'サ', 'ひだり'),
      k('右', 'derecha', 'ウ・ユウ', 'みぎ'),
      k('後', 'detrás, después', 'ゴ・コウ', 'うし(ろ)・あと'),
      k('午', 'mediodía', 'ゴ', ''),
    ],
    note: '午 es el mediodía: 午前 es «antes del mediodía» (a. m.) y 午後, «después del mediodía» (p. m.).',
    words: words('上|うえ|ue|arriba, 下|した|shita|abajo, 中|なか|naka|dentro, 外|そと|soto|fuera, 右|みぎ|migi|derecha, 左|ひだり|hidari|izquierda, 午前|ごぜん|gozen|por la mañana (a. m.), 午後|ごご|gogo|por la tarde (p. m.)'),
  },
  {
    id: 'kj7',
    title: 'En la estación',
    chars: [
      k('東', 'este', 'トウ', 'ひがし'),
      k('西', 'oeste', 'セイ・サイ', 'にし'),
      k('南', 'sur', 'ナン', 'みなみ'),
      k('北', 'norte', 'ホク', 'きた'),
      k('口', 'boca, entrada', 'コウ', 'くち'),
      k('出', 'salir', 'シュツ', 'で(る)・だ(す)'),
      k('入', 'entrar', 'ニュウ', 'はい(る)・い(れる)'),
      k('駅', 'estación', 'エキ', ''),
    ],
    note: 'En las estaciones grandes las salidas se llaman por su punto cardinal: 東口, 西口… Y en cualquier edificio verás 出口 (salida) e 入口 (entrada).',
    words: words('東口|ひがしぐち|higashiguchi|salida este, 西口|にしぐち|nishiguchi|salida oeste, 南口|みなみぐち|minamiguchi|salida sur, 北口|きたぐち|kitaguchi|salida norte, 出口|でぐち|deguchi|salida, 入口|いりぐち|iriguchi|entrada, 駅|えき|eki|estación'),
  },
  {
    id: 'kj8',
    title: 'Naturaleza',
    chars: [
      k('山', 'montaña', 'サン', 'やま'),
      k('川', 'río', 'セン', 'かわ'),
      k('天', 'cielo', 'テン', 'あま・あめ'),
      k('気', 'energía, ánimo', 'キ・ケ', ''),
      k('雨', 'lluvia', 'ウ', 'あめ'),
      k('花', 'flor', 'カ', 'はな'),
    ],
    note: '気 casi nunca va solo, pero aparece en muchísimas palabras: 天気 (el tiempo), 元気 (bien de salud), 気をつけて (ten cuidado).',
    words: words('山|やま|yama|montaña, 川|かわ|kawa|río, 天気|てんき|tenki|el tiempo (meteorológico), 雨|あめ|ame|lluvia, 花|はな|hana|flor, 花火|はなび|hanabi|fuegos artificiales, 火山|かざん|kazan|volcán'),
  },
  {
    id: 'kj9',
    title: 'Verbos I',
    chars: [
      k('行', 'ir', 'コウ・ギョウ', 'い(く)'),
      k('来', 'venir', 'ライ', 'く(る)・き(ます)'),
      k('見', 'ver', 'ケン', 'み(る)'),
      k('聞', 'oír, preguntar', 'ブン', 'き(く)'),
      k('食', 'comer', 'ショク', 'た(べる)'),
      k('飲', 'beber', 'イン', 'の(む)'),
      k('読', 'leer', 'ドク', 'よ(む)'),
      k('書', 'escribir', 'ショ', 'か(く)'),
    ],
    note: 'La parte en hiragana que sigue al kanji (okurigana) es la que cambia al conjugar: 食べる, 食べます, 食べた.',
    words: words('行く|いく|iku|ir, 来る|くる|kuru|venir, 見る|みる|miru|ver, 聞く|きく|kiku|escuchar, 食べる|たべる|taberu|comer, 飲む|のむ|nomu|beber, 読む|よむ|yomu|leer, 書く|かく|kaku|escribir, 来年|らいねん|rainen|el año que viene, 来月|らいげつ|raigetsu|el mes que viene'),
  },
  {
    id: 'kj10',
    title: 'Verbos II',
    chars: [
      k('話', 'hablar', 'ワ', 'はな(す)・はなし'),
      k('言', 'decir', 'ゲン・ゴン', 'い(う)・こと'),
      k('買', 'comprar', 'バイ', 'か(う)'),
      k('休', 'descansar', 'キュウ', 'やす(む)'),
      k('立', 'ponerse de pie', 'リツ', 'た(つ)'),
      k('会', 'reunirse', 'カイ', 'あ(う)'),
    ],
    note: '会う es quedar o encontrarse con alguien. Es el あいましょう de la línea de planes: 駅で会いましょう.',
    words: words('話す|はなす|hanasu|hablar, 言う|いう|iu|decir, 買う|かう|kau|comprar, 休む|やすむ|yasumu|descansar, 立つ|たつ|tatsu|ponerse de pie, 会う|あう|au|quedar con alguien, 会話|かいわ|kaiwa|conversación, 休日|きゅうじつ|kyuujitsu|día libre'),
  },
  {
    id: 'kj11',
    title: 'Adjetivos',
    chars: [
      k('大', 'grande', 'ダイ・タイ', 'おお(きい)'),
      k('小', 'pequeño', 'ショウ', 'ちい(さい)・こ'),
      k('高', 'alto, caro', 'コウ', 'たか(い)'),
      k('安', 'barato; tranquilo', 'アン', 'やす(い)'),
      k('新', 'nuevo', 'シン', 'あたら(しい)'),
      k('古', 'viejo', 'コ', 'ふる(い)'),
      k('長', 'largo; jefe', 'チョウ', 'なが(い)'),
      k('白', 'blanco', 'ハク', 'しろ(い)'),
      k('多', 'mucho', 'タ', 'おお(い)'),
      k('少', 'poco', 'ショウ', 'すく(ない)・すこ(し)'),
    ],
    note: 'Ojo con 大 (grande) y 多 (mucho): los dos se leen おお. Y con 小 (pequeño) y 少 (poco), que se parecen mucho.',
    words: words('大きい|おおきい|ookii|grande, 小さい|ちいさい|chiisai|pequeño, 高い|たかい|takai|caro; alto, 安い|やすい|yasui|barato, 新しい|あたらしい|atarashii|nuevo, 古い|ふるい|furui|viejo, 長い|ながい|nagai|largo, 白い|しろい|shiroi|blanco, 多い|おおい|ooi|abundante, 少し|すこし|sukoshi|un poco, 大学|だいがく|daigaku|universidad'),
  },
  {
    id: 'kj12',
    title: 'El día a día',
    chars: [
      k('今', 'ahora', 'コン', 'いま'),
      k('毎', 'cada', 'マイ', ''),
      k('週', 'semana', 'シュウ', ''),
      k('電', 'electricidad', 'デン', ''),
      k('車', 'coche', 'シャ', 'くるま'),
      k('社', 'empresa; santuario', 'シャ', 'やしろ'),
      k('店', 'tienda', 'テン', 'みせ'),
      k('道', 'camino', 'ドウ', 'みち'),
    ],
    note: '今日 (hoy) se lee きょう: la lectura es de la palabra entera, no de cada kanji. Pasa con unas pocas palabras muy comunes.',
    words: words('今|いま|ima|ahora, 毎日|まいにち|mainichi|todos los días, 今日|きょう|kyou|hoy, 今週|こんしゅう|konshuu|esta semana, 毎週|まいしゅう|maishuu|cada semana, 電車|でんしゃ|densha|tren, 電話|でんわ|denwa|teléfono, 車|くるま|kuruma|coche, 会社|かいしゃ|kaisha|empresa, 店|みせ|mise|tienda, 道|みち|michi|calle'),
  },
];

export interface KanjiLine {
  id: 'kanji';
  badge: string;
  title: string;
  titleJp: string;
  description: string;
  color: string;
  lessons: KanjiLesson[];
}

export const KANJI_LINE: KanjiLine = {
  id: 'kanji',
  badge: '字',
  title: 'Kanji del N5',
  titleJp: 'かんじ',
  description: 'Los kanji del JLPT N5: significado, lecturas y palabras que ya conoces. Mejor después del hiragana.',
  color: '#5f3dc4',
  lessons: LESSONS,
};

export const KANJI_LESSONS = KANJI_LINE.lessons;
export const kanjiLessonById = (id: string) => KANJI_LESSONS.find((l) => l.id === id);

/** Es un kanji (no kana ni signo). */
export const isKanji = (c: string) => /[㐀-鿿々]/.test(c);

/** Kanji de las estaciones anteriores a `id`. */
export function kanjiBefore(id: string): KanjiLesson['chars'] {
  const idx = KANJI_LESSONS.findIndex((l) => l.id === id);
  return KANJI_LESSONS.slice(0, idx).flatMap((l) => l.chars);
}

/** Palabras de esta estación y las anteriores. */
export function kanjiWordsUpTo(id: string): KanjiWord[] {
  const idx = KANJI_LESSONS.findIndex((l) => l.id === id);
  return KANJI_LESSONS.slice(0, idx + 1).flatMap((l) => l.words);
}

/** Estación que toca (la primera sin completar), o null si la línea está terminada. */
export const nextKanjiLesson = (completed: Record<string, unknown>) => KANJI_LESSONS.find((l) => !completed[l.id]) ?? null;

/** Se puede abrir: ya hecha o es la siguiente. */
export const kanjiUnlocked = (id: string, completed: Record<string, unknown>) =>
  KANJI_LESSONS.some((l) => l.id === id) && (!!completed[id] || nextKanjiLesson(completed)?.id === id);

/** Palabra de ejemplo para presentar un kanji: la primera de la línea que lo usa. */
export const exampleFor = (jp: string) => KANJI_LESSONS.flatMap((l) => l.words).find((w) => w.jp.includes(jp));
