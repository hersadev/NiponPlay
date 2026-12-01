import type { KanjiInfo } from '../types';

/**
 * Líneas de kanji del JLPT N5 y N4: opcionales y en paralelo a la ruta, como las de kana.
 * La del N4 se abre al terminar la del N5.
 *
 * Cada estación presenta unos kanji y trae palabras que solo usan los kanji de esa
 * estación, de las anteriores y de las líneas anteriores (el resto, en kana).
 * `npm run verify` lo comprueba, y también que la lectura en kana coincida con el romaji.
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

const N5: KanjiLesson[] = [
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

const N4: KanjiLesson[] = [
  {
    id: 'k4-1',
    title: 'La familia',
    chars: [
      k('兄', 'hermano mayor', 'キョウ・ケイ', 'あに'),
      k('姉', 'hermana mayor', 'シ', 'あね'),
      k('弟', 'hermano menor', 'テイ・ダイ', 'おとうと'),
      k('妹', 'hermana menor', 'マイ', 'いもうと'),
      k('家', 'casa, hogar', 'カ・ケ', 'いえ・うち'),
      k('族', 'clan, grupo', 'ゾク', ''),
      k('親', 'padres; íntimo', 'シン', 'おや・した(しい)'),
      k('私', 'yo; privado', 'シ', 'わたし'),
      k('自', 'uno mismo', 'ジ・シ', 'みずか(ら)'),
      k('者', 'el que hace algo', 'シャ', 'もの'),
    ],
    note: 'Como con 父 y 母, 兄 (あに) y 姉 (あね) son tus hermanos mayores; los de otra persona son おにいさん y おねえさん.',
    words: words('兄|あに|ani|mi hermano mayor, 姉|あね|ane|mi hermana mayor, 弟|おとうと|otouto|hermano menor, 妹|いもうと|imouto|hermana menor, 家族|かぞく|kazoku|familia, 親|おや|oya|los padres, 私|わたし|watashi|yo, 自分|じぶん|jibun|uno mismo, 学者|がくしゃ|gakusha|investigador'),
  },
  {
    id: 'k4-2',
    title: 'Estaciones y momentos del día',
    chars: [
      k('春', 'primavera', 'シュン', 'はる'),
      k('夏', 'verano', 'カ', 'なつ'),
      k('秋', 'otoño', 'シュウ', 'あき'),
      k('冬', 'invierno', 'トウ', 'ふゆ'),
      k('朝', 'mañana (temprano)', 'チョウ', 'あさ'),
      k('昼', 'día (horas de luz)', 'チュウ', 'ひる'),
      k('夕', 'atardecer', 'セキ', 'ゆう'),
      k('夜', 'noche', 'ヤ', 'よる・よ'),
      k('暑', 'calor (del tiempo)', 'ショ', 'あつ(い)'),
      k('寒', 'frío (del tiempo)', 'カン', 'さむ(い)'),
    ],
    note: '今朝 (けさ) se lee como palabra entera, igual que 今日 (きょう).',
    words: words('春|はる|haru|primavera, 夏休み|なつやすみ|natsuyasumi|vacaciones de verano, 秋|あき|aki|otoño, 冬|ふゆ|fuyu|invierno, 毎朝|まいあさ|maiasa|cada mañana, 昼|ひる|hiru|mediodía, 夕べ|ゆうべ|yuube|anoche, 夜|よる|yoru|noche, 暑い|あつい|atsui|caluroso, 寒い|さむい|samui|frío, 今朝|けさ|kesa|esta mañana'),
  },
  {
    id: 'k4-3',
    title: 'Fechas y planes',
    chars: [
      k('曜', 'día de la semana', 'ヨウ', ''),
      k('明', 'claro, brillante', 'メイ・ミョウ', 'あか(るい)・あ(ける)'),
      k('去', 'pasado; irse', 'キョ・コ', 'さ(る)'),
      k('早', 'temprano, rápido', 'ソウ', 'はや(い)'),
      k('度', 'vez; grado', 'ド', 'たび'),
      k('映', 'proyectar, reflejar', 'エイ', 'うつ(る)'),
      k('画', 'dibujo; trazo', 'ガ・カク', ''),
      k('計', 'medir, calcular', 'ケイ', 'はか(る)'),
    ],
    note: 'Los días de la semana son el kanji del día + 曜日: 月曜日 (lunes), 金曜日 (viernes)…',
    words: words('月曜日|げつようび|getsuyoubi|lunes, 日曜日|にちようび|nichiyoubi|domingo, 明日|あした|ashita|mañana (el día siguiente), 去年|きょねん|kyonen|el año pasado, 早い|はやい|hayai|temprano, 今度|こんど|kondo|la próxima vez, 映画|えいが|eiga|película, 時計|とけい|tokei|reloj, 明るい|あかるい|akarui|luminoso'),
  },
  {
    id: 'k4-4',
    title: 'Colores y cuerpo',
    chars: [
      k('赤', 'rojo', 'セキ', 'あか(い)'),
      k('青', 'azul', 'セイ', 'あお(い)'),
      k('黒', 'negro', 'コク', 'くろ(い)'),
      k('色', 'color', 'ショク・シキ', 'いろ'),
      k('体', 'cuerpo', 'タイ', 'からだ'),
      k('頭', 'cabeza', 'トウ・ズ', 'あたま'),
      k('顔', 'cara', 'ガン', 'かお'),
      k('首', 'cuello', 'シュ', 'くび'),
      k('手', 'mano', 'シュ', 'て'),
      k('足', 'pie; bastar', 'ソク', 'あし・た(りる)'),
    ],
    note: '青 es el azul, pero también el verde de los semáforos y de las hojas jóvenes: あおしんごう es el semáforo en verde.',
    words: words('赤い|あかい|akai|rojo, 青い|あおい|aoi|azul, 黒い|くろい|kuroi|negro, 色|いろ|iro|color, 体|からだ|karada|cuerpo, 頭|あたま|atama|cabeza, 顔|かお|kao|cara, 首|くび|kubi|cuello, 手|て|te|mano, 足|あし|ashi|pie'),
  },
  {
    id: 'k4-5',
    title: 'Ciudades y lugares',
    chars: [
      k('町', 'barrio, pueblo', 'チョウ', 'まち'),
      k('村', 'aldea', 'ソン', 'むら'),
      k('市', 'ciudad; mercado', 'シ', 'いち'),
      k('区', 'distrito', 'ク', ''),
      k('県', 'prefectura', 'ケン', ''),
      k('都', 'capital; metrópoli', 'ト・ツ', 'みやこ'),
      k('京', 'la capital (Kioto, Tokio)', 'キョウ・ケイ', ''),
      k('場', 'lugar, sitio', 'ジョウ', 'ば'),
      k('所', 'emplazamiento', 'ショ', 'ところ'),
      k('屋', 'tienda; tejado', 'オク', 'や'),
    ],
    note: '東京 es «la capital del este» y 京都, «la capital»: fue la capital de Japón durante más de mil años.',
    words: words('町|まち|machi|barrio, 村|むら|mura|aldea, 市場|いちば|ichiba|mercado, 区|く|ku|distrito, 県|けん|ken|prefectura, 東京|とうきょう|toukyou|Tokio, 京都|きょうと|kyouto|Kioto, 場所|ばしょ|basho|lugar, 所|ところ|tokoro|sitio, 本屋|ほんや|hon\'ya|librería'),
  },
  {
    id: 'k4-6',
    title: 'Edificios',
    chars: [
      k('館', 'edificio público', 'カン', 'やかた'),
      k('院', 'institución', 'イン', ''),
      k('室', 'sala, habitación', 'シツ', 'むろ'),
      k('堂', 'salón', 'ドウ', ''),
      k('門', 'portón', 'モン', 'かど'),
      k('図', 'plano, dibujo', 'ズ・ト', 'はか(る)'),
      k('病', 'enfermedad', 'ビョウ', 'やまい'),
      k('医', 'medicina (ciencia)', 'イ', ''),
      k('銀', 'plata', 'ギン', ''),
    ],
    words: words('図書館|としょかん|toshokan|biblioteca, 病院|びょういん|byouin|hospital, 医者|いしゃ|isha|médico, 図書室|としょしつ|toshoshitsu|sala de lectura, 食堂|しょくどう|shokudou|comedor, 門|もん|mon|portón, 銀行|ぎんこう|ginkou|banco, 病気|びょうき|byouki|enfermedad, 映画館|えいがかん|eigakan|cine'),
  },
  {
    id: 'k4-7',
    title: 'Comida',
    chars: [
      k('飯', 'arroz cocido; comida', 'ハン', 'めし'),
      k('肉', 'carne', 'ニク', ''),
      k('牛', 'vaca', 'ギュウ', 'うし'),
      k('魚', 'pez', 'ギョ', 'さかな・うお'),
      k('茶', 'té', 'チャ・サ', ''),
      k('料', 'tarifa; ingrediente', 'リョウ', ''),
      k('理', 'razón, lógica', 'リ', ''),
      k('味', 'sabor', 'ミ', 'あじ'),
      k('菜', 'verdura, hoja', 'サイ', 'な'),
      k('野', 'campo', 'ヤ', 'の'),
    ],
    note: 'ご飯 es el arroz cocido y, por extensión, cualquier comida: 朝ご飯 (desayuno), 昼ご飯 (almuerzo).',
    words: words('ご飯|ごはん|gohan|comida, 牛肉|ぎゅうにく|gyuuniku|carne de ternera, 牛|うし|ushi|vaca, 魚|さかな|sakana|pescado, お茶|おちゃ|ocha|té, 料理|りょうり|ryouri|cocina (los platos), 味|あじ|aji|sabor, 野菜|やさい|yasai|verdura, 朝ご飯|あさごはん|asagohan|desayuno, 昼ご飯|ひるごはん|hirugohan|almuerzo'),
  },
  {
    id: 'k4-8',
    title: 'Ropa y objetos',
    chars: [
      k('服', 'ropa', 'フク', ''),
      k('紙', 'papel', 'シ', 'かみ'),
      k('物', 'cosa, objeto', 'ブツ・モツ', 'もの'),
      k('品', 'artículo, producto', 'ヒン', 'しな'),
      k('洋', 'Occidente; océano', 'ヨウ', ''),
      k('着', 'vestir; llegar', 'チャク', 'き(る)・つ(く)'),
      k('切', 'cortar', 'セツ', 'き(る)'),
      k('持', 'llevar, sostener', 'ジ', 'も(つ)'),
      k('用', 'uso, utilidad', 'ヨウ', 'もち(いる)'),
      k('不', 'no, des-', 'フ・ブ', ''),
    ],
    note: '着る (ponerse ropa) y 切る (cortar) se leen igual, きる: el kanji deshace la duda.',
    words: words('洋服|ようふく|youfuku|ropa occidental, 手紙|てがみ|tegami|carta, 買い物|かいもの|kaimono|compras, 食べ物|たべもの|tabemono|alimentos, 品物|しなもの|shinamono|mercancía, 着る|きる|kiru|ponerse ropa, 切手|きって|kitte|sello de correos, 持つ|もつ|motsu|llevar, 用|よう|you|recado, 不安|ふあん|fuan|inquietud'),
  },
  {
    id: 'k4-9',
    title: 'Estudiar',
    chars: [
      k('教', 'enseñar', 'キョウ', 'おし(える)'),
      k('習', 'aprender practicando', 'シュウ', 'なら(う)'),
      k('勉', 'esfuerzo', 'ベン', ''),
      k('強', 'fuerte', 'キョウ・ゴウ', 'つよ(い)'),
      k('字', 'letra, carácter', 'ジ', ''),
      k('漢', 'China (antigua)', 'カン', ''),
      k('英', 'Inglaterra; brillante', 'エイ', ''),
      k('文', 'texto, frase', 'ブン・モン', 'ふみ'),
      k('問', 'cuestión', 'モン', 'と(う)'),
      k('題', 'tema, título', 'ダイ', ''),
    ],
    note: '勉強 (estudio) es literalmente «esfuerzo + fuerte»: estudiar es esforzarse.',
    words: words('教える|おしえる|oshieru|enseñar, 習う|ならう|narau|aprender, 勉強|べんきょう|benkyou|estudio, 強い|つよい|tsuyoi|fuerte, 漢字|かんじ|kanji|kanji, 英語|えいご|eigo|inglés, 文字|もじ|moji|letra, 問題|もんだい|mondai|problema, 教室|きょうしつ|kyoushitsu|aula, 文|ぶん|bun|oración'),
  },
  {
    id: 'k4-10',
    title: 'Moverse',
    chars: [
      k('歩', 'caminar', 'ホ', 'ある(く)'),
      k('走', 'correr', 'ソウ', 'はし(る)'),
      k('乗', 'subirse a un vehículo', 'ジョウ', 'の(る)'),
      k('運', 'transportar; suerte', 'ウン', 'はこ(ぶ)'),
      k('動', 'moverse', 'ドウ', 'うご(く)'),
      k('転', 'rodar, girar', 'テン', 'ころ(ぶ)'),
      k('通', 'pasar por', 'ツウ', 'とお(る)・かよ(う)'),
      k('送', 'enviar', 'ソウ', 'おく(る)'),
      k('帰', 'volver', 'キ', 'かえ(る)'),
      k('起', 'despertarse', 'キ', 'お(きる)'),
    ],
    words: words('歩く|あるく|aruku|caminar, 走る|はしる|hashiru|correr, 乗る|のる|noru|subirse, 運転|うんてん|unten|conducción, 動く|うごく|ugoku|moverse, 自転車|じてんしゃ|jitensha|bicicleta, 通う|かよう|kayou|ir a menudo (a clase), 送る|おくる|okuru|enviar, 帰る|かえる|kaeru|volver a casa, 起きる|おきる|okiru|despertarse, 運動|うんどう|undou|ejercicio físico'),
  },
  {
    id: 'k4-11',
    title: 'Verbos de cada día',
    chars: [
      k('住', 'vivir en un sitio', 'ジュウ', 'す(む)'),
      k('使', 'usar', 'シ', 'つか(う)'),
      k('作', 'crear', 'サク・サ', 'つく(る)'),
      k('借', 'pedir prestado', 'シャク', 'か(りる)'),
      k('貸', 'prestar', 'タイ', 'か(す)'),
      k('待', 'esperar', 'タイ', 'ま(つ)'),
      k('洗', 'lavar', 'セン', 'あら(う)'),
      k('働', 'trabajar', 'ドウ', 'はたら(く)'),
      k('始', 'empezar', 'シ', 'はじ(める)'),
      k('終', 'terminar', 'シュウ', 'お(わる)'),
    ],
    note: 'Ojo con 借りる (pedir prestado) y 貸す (prestar): se confunden hasta en español.',
    words: words('住む|すむ|sumu|vivir, 住所|じゅうしょ|juusho|dirección postal, 使う|つかう|tsukau|usar, 作る|つくる|tsukuru|hacer, 借りる|かりる|kariru|pedir prestado, 貸す|かす|kasu|prestar, 待つ|まつ|matsu|esperar, 洗う|あらう|arau|lavar, 働く|はたらく|hataraku|trabajar, 始める|はじめる|hajimeru|empezar, 終わる|おわる|owaru|terminar'),
  },
  {
    id: 'k4-12',
    title: 'Pensar y sentir',
    chars: [
      k('思', 'pensar, sentir', 'シ', 'おも(う)'),
      k('考', 'reflexionar', 'コウ', 'かんが(える)'),
      k('知', 'saber, conocer', 'チ', 'し(る)'),
      k('心', 'corazón', 'シン', 'こころ'),
      k('意', 'intención, sentido', 'イ', ''),
      k('好', 'gustar', 'コウ', 'す(き)'),
      k('楽', 'diversión; comodidad', 'ガク・ラク', 'たの(しい)'),
      k('悪', 'malo', 'アク', 'わる(い)'),
      k('急', 'urgente', 'キュウ', 'いそ(ぐ)'),
      k('特', 'especial', 'トク', ''),
    ],
    note: '思う es pensar algo que sientes u opinas; 考える, pensar dándole vueltas.',
    words: words('思う|おもう|omou|creer, 考える|かんがえる|kangaeru|reflexionar, 知る|しる|shiru|saber, 心|こころ|kokoro|corazón, 意味|いみ|imi|significado, 好き|すき|suki|que te gusta, 楽しい|たのしい|tanoshii|divertido, 悪い|わるい|warui|malo, 急ぐ|いそぐ|isogu|darse prisa, 特に|とくに|tokuni|especialmente'),
  },
  {
    id: 'k4-13',
    title: 'Sonido, luz y mundo',
    chars: [
      k('音', 'sonido', 'オン', 'おと'),
      k('歌', 'canción', 'カ', 'うた・うた(う)'),
      k('声', 'voz', 'セイ', 'こえ'),
      k('写', 'copiar; fotografiar', 'シャ', 'うつ(す)'),
      k('真', 'verdad', 'シン', 'ま'),
      k('光', 'luz', 'コウ', 'ひかり'),
      k('風', 'viento', 'フウ', 'かぜ'),
      k('世', 'sociedad; época', 'セイ・セ', 'よ'),
      k('界', 'mundo, ámbito', 'カイ', ''),
      k('発', 'partir; emitir', 'ハツ', ''),
    ],
    note: '写真 (foto) es «copiar la verdad», y 音楽 (música), «sonido que divierte».',
    words: words('音楽|おんがく|ongaku|música, 歌う|うたう|utau|cantar, 声|こえ|koe|voz, 写真|しゃしん|shashin|foto, 光|ひかり|hikari|luz, 風|かぜ|kaze|viento, 世界|せかい|sekai|el mundo, 出発|しゅっぱつ|shuppatsu|salida de un viaje, 真ん中|まんなか|mannaka|el centro'),
  },
  {
    id: 'k4-14',
    title: 'Trabajo y viajes',
    chars: [
      k('旅', 'viaje', 'リョ', 'たび'),
      k('員', 'miembro', 'イン', ''),
      k('仕', 'servir', 'シ', 'つか(える)'),
      k('事', 'hecho, asunto', 'ジ', 'こと'),
      k('業', 'negocio, industria', 'ギョウ', 'わざ'),
      k('産', 'producir', 'サン', 'う(む)'),
      k('工', 'obra, artesanía', 'コウ・ク', ''),
      k('研', 'pulir', 'ケン', 'と(ぐ)'),
      k('究', 'investigar', 'キュウ', 'きわ(める)'),
      k('質', 'calidad, naturaleza', 'シツ・シチ', ''),
    ],
    note: 'お土産 (おみやげ) es el regalo típico que se trae de un viaje: llegar de vacaciones sin él a la oficina queda fatal.',
    words: words('旅行|りょこう|ryokou|viaje, 会社員|かいしゃいん|kaishain|empleado de empresa, 店員|てんいん|ten\'in|dependiente, 仕事|しごと|shigoto|trabajo, 事|こと|koto|cosa, 工業|こうぎょう|kougyou|industria, お土産|おみやげ|omiyage|recuerdo de viaje, 研究|けんきゅう|kenkyuu|investigación, 質問|しつもん|shitsumon|pregunta, 工場|こうじょう|koujou|fábrica'),
  },
  {
    id: 'k4-15',
    title: 'Cómo es',
    chars: [
      k('暗', 'oscuro', 'アン', 'くら(い)'),
      k('重', 'pesado', 'ジュウ', 'おも(い)'),
      k('軽', 'ligero', 'ケイ', 'かる(い)'),
      k('短', 'corto', 'タン', 'みじか(い)'),
      k('低', 'bajo', 'テイ', 'ひく(い)'),
      k('弱', 'débil', 'ジャク', 'よわ(い)'),
      k('近', 'cerca', 'キン', 'ちか(い)'),
      k('遠', 'lejos', 'エン', 'とお(い)'),
      k('広', 'amplio', 'コウ', 'ひろ(い)'),
      k('同', 'igual', 'ドウ', 'おな(じ)'),
    ],
    note: 'Casi todos van en parejas de contrarios: 重い/軽い, 近い/遠い, 強い/弱い, 長い/短い, 高い/低い.',
    words: words('暗い|くらい|kurai|oscuro, 重い|おもい|omoi|pesado, 軽い|かるい|karui|ligero, 短い|みじかい|mijikai|corto, 低い|ひくい|hikui|bajo, 弱い|よわい|yowai|débil, 近い|ちかい|chikai|cercano, 遠い|とおい|tooi|lejano, 広い|ひろい|hiroi|amplio, 同じ|おなじ|onaji|igual'),
  },
  {
    id: 'k4-16',
    title: 'Naturaleza y animales',
    chars: [
      k('犬', 'perro', 'ケン', 'いぬ'),
      k('鳥', 'pájaro', 'チョウ', 'とり'),
      k('海', 'mar', 'カイ', 'うみ'),
      k('空', 'cielo; vacío', 'クウ', 'そら・あ(く)'),
      k('地', 'suelo; lugar', 'チ・ジ', ''),
      k('池', 'estanque', 'チ', 'いけ'),
      k('森', 'bosque', 'シン', 'もり'),
      k('林', 'arboleda', 'リン', 'はやし'),
      k('田', 'arrozal', 'デン', 'た'),
      k('方', 'dirección; manera', 'ホウ', 'かた'),
    ],
    note: 'Fíjate en cómo se construyen: 木 es un árbol, 林 son dos (arboleda) y 森, tres (bosque).',
    words: words('犬|いぬ|inu|perro, 小鳥|ことり|kotori|pajarito, 海|うみ|umi|mar, 空|そら|sora|cielo, 地図|ちず|chizu|mapa, 池|いけ|ike|estanque, 森|もり|mori|bosque, 林|はやし|hayashi|arboleda, 田中|たなか|tanaka|Tanaka (apellido), 夕方|ゆうがた|yuugata|al anochecer'),
  },
  {
    id: 'k4-17',
    title: 'Más palabras útiles',
    chars: [
      k('有', 'existir, poseer', 'ユウ・ウ', 'あ(る)'),
      k('元', 'principio, raíz', 'ゲン・ガン', 'もと'),
      k('代', 'época; precio', 'ダイ・タイ', 'か(わる)'),
      k('台', 'plataforma, soporte', 'ダイ・タイ', ''),
      k('力', 'fuerza', 'リョク・リキ', 'ちから'),
      k('別', 'distinto; separar', 'ベツ', 'わか(れる)'),
      k('開', 'abrir', 'カイ', 'あ(ける)・ひら(く)'),
      k('売', 'vender', 'バイ', 'う(る)'),
      k('答', 'respuesta', 'トウ', 'こた(える)'),
      k('試', 'probar, ensayo', 'シ', 'ため(す)'),
    ],
    note: 'Con estos ya reconoces los kanji más comunes del JLPT N4. 元気 (げんき), el de «¿qué tal?», es «energía de raíz».',
    words: words('有名|ゆうめい|yuumei|famoso, 元気|げんき|genki|bien de salud, 時代|じだい|jidai|época, 台所|だいどころ|daidokoro|la cocina (lugar), 力|ちから|chikara|fuerza, 別|べつ|betsu|otro distinto, 開ける|あける|akeru|abrir, 売る|うる|uru|vender, 答え|こたえ|kotae|respuesta, 入試|にゅうし|nyuushi|examen de acceso'),
  },
];

export interface KanjiLine {
  id: string;
  badge: string;
  title: string;
  titleJp: string;
  description: string;
  color: string;
  lessons: KanjiLesson[];
}

export const KANJI_LINES: KanjiLine[] = [
  {
    id: 'kanji',
    badge: '字',
    title: 'Kanji del N5',
    titleJp: 'かんじ',
    description: 'Los kanji del JLPT N5: significado, lecturas y palabras que ya conoces. Mejor después del hiragana.',
    color: '#5f3dc4',
    lessons: N5,
  },
  {
    id: 'kanjiN4',
    badge: '漢',
    title: 'Kanji del N4',
    titleJp: 'かんじ・N4',
    description: 'Los 167 kanji del JLPT N4, con palabras que solo usan lo que ya sabes. Se abre al terminar los del N5.',
    color: '#1971c2',
    lessons: N4,
  },
];

/** La línea del N5 (la primera). */
export const KANJI_LINE = KANJI_LINES[0];

/** Todas las estaciones de kanji, de todas las líneas. */
export const KANJI_LESSONS: KanjiLesson[] = KANJI_LINES.flatMap((l) => l.lessons);
export const KANJI_LINE_OF: Record<string, KanjiLine> = {};
for (const line of KANJI_LINES) for (const l of line.lessons) KANJI_LINE_OF[l.id] = line;

export const kanjiLessonById = (id: string) => KANJI_LESSONS.find((l) => l.id === id);

/** Es un kanji (no kana ni signo). */
export const isKanji = (c: string) => /[㐀-鿿々]/.test(c);

/** Kanji de las estaciones anteriores a `id`, en su misma línea. */
export function kanjiBefore(id: string): KanjiLesson['chars'] {
  const line = KANJI_LINE_OF[id];
  const idx = line.lessons.findIndex((l) => l.id === id);
  return line.lessons.slice(0, idx).flatMap((l) => l.chars);
}

/** Kanji que ya se conocen al empezar `id`: los de las líneas anteriores y los de las estaciones anteriores. */
export function kanjiKnownBefore(id: string): KanjiLesson['chars'] {
  const idx = KANJI_LESSONS.findIndex((l) => l.id === id);
  return KANJI_LESSONS.slice(0, idx).flatMap((l) => l.chars);
}

/** Palabras de esta estación y las anteriores de su línea. */
export function kanjiWordsUpTo(id: string): KanjiWord[] {
  const line = KANJI_LINE_OF[id];
  const idx = line.lessons.findIndex((l) => l.id === id);
  return line.lessons.slice(0, idx + 1).flatMap((l) => l.words);
}

/** La línea está terminada. */
export const kanjiLineDone = (line: KanjiLine, completed: Record<string, unknown>) => line.lessons.every((l) => completed[l.id]);

/** La línea está abierta: es la primera o la anterior ya está terminada. */
export function kanjiLineOpen(line: KanjiLine, completed: Record<string, unknown>): boolean {
  const i = KANJI_LINES.indexOf(line);
  return i <= 0 || kanjiLineDone(KANJI_LINES[i - 1], completed);
}

/** Estación que toca en una línea (la primera sin completar), o null si está terminada. */
export const nextKanjiLesson = (line: KanjiLine, completed: Record<string, unknown>) => line.lessons.find((l) => !completed[l.id]) ?? null;

/** Se puede abrir: ya hecha, o es la siguiente de una línea abierta. */
export function kanjiUnlocked(id: string, completed: Record<string, unknown>): boolean {
  const line = KANJI_LINE_OF[id];
  if (!line) return false;
  return !!completed[id] || (kanjiLineOpen(line, completed) && nextKanjiLesson(line, completed)?.id === id);
}

/** Palabra de ejemplo para presentar un kanji: la primera, en orden, que lo usa. */
export const exampleFor = (jp: string) => KANJI_LESSONS.flatMap((l) => l.words).find((w) => w.jp.includes(jp));

/**
 * Kanji de significado parecido: nunca se ofrecen como opción incorrecta el uno del otro,
 * porque los dos podrían parecer correctos.
 */
export const SIMILAR_KANJI: string[][] = [
  ['前', '先'], ['都', '京'], ['場', '所'], ['思', '考'], ['天', '空'], ['土', '地'], ['世', '界'],
  ['出', '発'], ['持', '有'], ['本', '元'], ['午', '昼'], ['家', '族'], ['物', '品'], ['事', '用'],
];
export const similarKanji = (a: string, b: string) => SIMILAR_KANJI.some((g) => g.includes(a) && g.includes(b));
