import type { KanaChar } from '../types';

/**
 * Líneas de hiragana y katakana: se hacen a su ritmo, en paralelo a la ruta
 * principal (que está escrita en kana con romaji y no las necesita).
 *
 * Cada lección presenta unos caracteres y trae palabras para leer que solo usan
 * lo aprendido hasta entonces en esa línea (lo comprueba `npm run verify`).
 */

export interface KanaWord {
  jp: string;
  ro: string;
  es: string;
}

export interface KanaLesson {
  id: string;
  title: string;
  chars: KanaChar[];
  /** Signos que se explican en la nota pero no se practican sueltos (っ, ー…). */
  extras?: string;
  note?: string;
  words: KanaWord[];
}

export interface KanaLine {
  id: 'hiragana' | 'katakana';
  /** Letra de la línea en el plano. */
  badge: string;
  title: string;
  titleJp: string;
  description: string;
  color: string;
  lessons: KanaLesson[];
}

/** Fila de caracteres: row('かきくけこ', 'ka ki ku ke ko'). Las combinaciones van separadas por espacios. */
function row(kana: string, romaji: string): KanaChar[] {
  const jp = kana.includes(' ') ? kana.split(' ') : [...kana];
  const ro = romaji.split(' ');
  if (jp.length !== ro.length) throw new Error(`Fila de kana descompensada: ${kana}`);
  return jp.map((c, i) => ({ jp: c, ro: ro[i] }));
}

/** Palabras: 'すし|sushi|sushi, いえ|ie|casa'. */
const words = (src: string): KanaWord[] =>
  src.split(',').map((w) => {
    const [jp, ro, es] = w.trim().split('|');
    return { jp, ro, es };
  });

const HIRAGANA: KanaLesson[] = [
  {
    id: 'kh1',
    title: 'Las vocales',
    chars: row('あいうえお', 'a i u e o'),
    note: 'En japonés cada sílaba suena siempre igual. Las cinco vocales son como las del español.',
    words: words('あい|ai|amor, いえ|ie|casa, うえ|ue|arriba, あおい|aoi|azul, いいえ|iie|no'),
  },
  {
    id: 'kh2',
    title: 'Fila K',
    chars: row('かきくけこ', 'ka ki ku ke ko'),
    note: 'La consonante k con cada vocal. Suena como en «casa», también delante de e y de i: け es «ke», き es «ki».',
    words: words('かお|kao|cara, あか|aka|rojo, いけ|ike|estanque, えき|eki|estación, こえ|koe|voz, きく|kiku|escuchar'),
  },
  {
    id: 'kh3',
    title: 'Fila S',
    chars: row('さしすせそ', 'sa shi su se so'),
    note: 'Ojo: し se lee «shi», no «si».',
    words: words('すし|sushi|sushi, あさ|asa|mañana, いす|isu|silla, かさ|kasa|paraguas, しお|shio|sal, せかい|sekai|mundo'),
  },
  {
    id: 'kh4',
    title: 'Fila T',
    chars: row('たちつてと', 'ta chi tsu te to'),
    note: 'Dos excepciones: ち se lee «chi» y つ se lee «tsu».',
    words: words('たかい|takai|alto, くつ|kutsu|zapato, ちかい|chikai|cerca, て|te|mano, そと|soto|fuera, とけい|tokei|reloj'),
  },
  {
    id: 'kh5',
    title: 'Fila N',
    chars: row('なにぬねの', 'na ni nu ne no'),
    words: words('なつ|natsu|verano, ねこ|neko|gato, いぬ|inu|perro, にく|niku|carne, おかね|okane|dinero, なに|nani|qué'),
  },
  {
    id: 'kh6',
    title: 'Fila H',
    chars: row('はひふへほ', 'ha hi fu he ho'),
    note: 'ふ suena entre «fu» y «hu», soplando suave. Como partícula, は se lee «wa» y へ se lee «e».',
    words: words('はな|hana|flor, ひと|hito|persona, ふね|fune|barco, へた|heta|torpe, ほし|hoshi|estrella, ひこうき|hikouki|avión'),
  },
  {
    id: 'kh7',
    title: 'Fila M',
    chars: row('まみむめも', 'ma mi mu me mo'),
    words: words('みみ|mimi|oreja, あたま|atama|cabeza, むし|mushi|insecto, あめ|ame|lluvia, もも|momo|melocotón, うみ|umi|mar'),
  },
  {
    id: 'kh8',
    title: 'Y, W y ん',
    chars: row('やゆよわをん', 'ya yu yo wa wo n'),
    note: 'を suena «o» y solo se usa como partícula de objeto. ん es la única consonante que va sola.',
    words: words('やま|yama|montaña, ゆき|yuki|nieve, ゆめ|yume|sueño, わたし|watashi|yo, ほん|hon|libro, にほん|nihon|Japón'),
  },
  {
    id: 'kh9',
    title: 'Fila R',
    chars: row('らりるれろ', 'ra ri ru re ro'),
    note: 'Suena como la r suave de «cara», nunca como la rr de «perro». A veces se acerca a la l.',
    words: words('さくら|sakura|cerezo, はる|haru|primavera, そら|sora|cielo, くるま|kuruma|coche, りす|risu|ardilla, しろい|shiroi|blanco'),
  },
  {
    id: 'kh10',
    title: 'G, Z y D',
    chars: row('がぎぐげござじずぜぞだぢづでど', 'ga gi gu ge go za ji zu ze zo da ji zu de do'),
    note: 'Las dos rayitas (゛, dakuten) cambian el sonido: か→が, さ→ざ, た→だ. ぢ y づ suenan como じ y ず, y casi no se usan.',
    words: words('かぎ|kagi|llave, ごご|gogo|tarde, かぜ|kaze|viento, ちず|chizu|mapa, みず|mizu|agua, ひげ|hige|barba, まど|mado|ventana, かぞく|kazoku|familia'),
  },
  {
    id: 'kh11',
    title: 'B y P',
    chars: row('ばびぶべぼぱぴぷぺぽ', 'ba bi bu be bo pa pi pu pe po'),
    note: 'En la fila H, las dos rayitas dan la B (は→ば) y el circulito (゜, handakuten) da la P (は→ぱ).',
    words: words('かばん|kaban|bolso, たべもの|tabemono|comida, えんぴつ|enpitsu|lápiz, さんぽ|sanpo|paseo, でんわ|denwa|teléfono, ともだち|tomodachi|amigo'),
  },
  {
    id: 'kh12',
    title: 'Combinaciones',
    chars: row('きゃ きゅ きょ しゃ しゅ しょ ちゃ ちゅ ちょ じゃ じゅ じょ', 'kya kyu kyo sha shu sho cha chu cho ja ju jo'),
    extras: 'っ',
    note: 'ゃ, ゅ, ょ pequeñas se juntan con la sílaba anterior: き + ゃ = きゃ (kya). La っ pequeña dobla la consonante siguiente: きって (kitte).',
    words: words('おちゃ|ocha|té, しゃしん|shashin|foto, きょう|kyou|hoy, いしゃ|isha|médico, きって|kitte|sello, がっこう|gakkou|escuela, ちょっと|chotto|un poco, じしょ|jisho|diccionario'),
  },
];

const KATAKANA: KanaLesson[] = [
  {
    id: 'kk1',
    title: 'Vocales y fila K',
    chars: row('アイウエオカキクケコ', 'a i u e o ka ki ku ke ko'),
    note: 'El katakana se usa sobre todo para palabras de otros idiomas. Suena igual que el hiragana: ア = あ.',
    words: words('ココア|kokoa|chocolate caliente, カカオ|kakao|cacao, イカ|ika|calamar'),
  },
  {
    id: 'kk2',
    title: 'Filas S y T',
    chars: row('サシスセソタチツテト', 'sa shi su se so ta chi tsu te to'),
    note: 'Cuidado: シ (shi) y ツ (tsu) se parecen mucho. En シ los trazos cortos van más tumbados.',
    words: words('テスト|tesuto|examen, スイス|suisu|Suiza, テキスト|tekisuto|libro de texto, タコス|takosu|tacos, キス|kisu|beso'),
  },
  {
    id: 'kk3',
    title: 'Filas N y H',
    chars: row('ナニヌネノハヒフヘホ', 'na ni nu ne no ha hi fu he ho'),
    words: words('ナイフ|naifu|cuchillo, ネクタイ|nekutai|corbata, テニス|tenisu|tenis'),
  },
  {
    id: 'kk4',
    title: 'Fila M e Y',
    chars: row('マミムメモヤユヨ', 'ma mi mu me mo ya yu yo'),
    words: words('メモ|memo|nota, トマト|tomato|tomate, マスク|masuku|mascarilla, ハム|hamu|jamón'),
  },
  {
    id: 'kk5',
    title: 'Fila R, ワ y ン',
    chars: row('ラリルレロワヲン', 'ra ri ru re ro wa wo n'),
    note: 'Ojo: ン (n) y ソ (so) se parecen, como シ y ツ. ヲ casi nunca se usa.',
    words: words('ホテル|hoteru|hotel, カメラ|kamera|cámara, レモン|remon|limón, ワイン|wain|vino, トイレ|toire|baño, メロン|meron|melón'),
  },
  {
    id: 'kk6',
    title: 'G, Z y D',
    chars: row('ガギグゲゴザジズゼゾダヂヅデド', 'ga gi gu ge go za ji zu ze zo da ji zu de do'),
    note: 'Las dos rayitas funcionan igual que en hiragana: カ→ガ, サ→ザ, タ→ダ.',
    words: words('ドア|doa|puerta, ラジオ|rajio|radio, ガム|gamu|chicle, デザイン|dezain|diseño, サンダル|sandaru|sandalias'),
  },
  {
    id: 'kk7',
    title: 'B, P y sonidos largos',
    chars: row('バビブベボパピプペポ', 'ba bi bu be bo pa pi pu pe po'),
    extras: 'ーッ',
    note: 'La raya ー alarga la vocal anterior: コーヒー (koohii). La ッ pequeña dobla la consonante: ベッド (beddo).',
    words: words('パン|pan|pan, テレビ|terebi|televisión, バス|basu|autobús, コーヒー|koohii|café, ケーキ|keeki|pastel, ベッド|beddo|cama, ピザ|piza|pizza, スペイン|supein|España'),
  },
  {
    id: 'kk8',
    title: 'Combinaciones',
    chars: row('キャ キュ キョ シャ シュ ショ チャ チュ チョ ジャ ジュ ジョ', 'kya kyu kyo sha shu sho cha chu cho ja ju jo'),
    note: 'ャ, ュ, ョ pequeñas, igual que en hiragana: シャ (sha), チョ (cho).',
    words: words('シャツ|shatsu|camisa, ジュース|juusu|zumo, チョコ|choko|chocolate, キャベツ|kyabetsu|col, ジャム|jamu|mermelada, シャワー|shawaa|ducha'),
  },
];

export const KANA_LINES: KanaLine[] = [
  {
    id: 'hiragana',
    badge: 'あ',
    title: 'Hiragana',
    titleJp: 'ひらがな',
    description: 'El silabario básico: con él está escrito casi todo el curso.',
    color: '#c2410c',
    lessons: HIRAGANA,
  },
  {
    id: 'katakana',
    badge: 'ア',
    title: 'Katakana',
    titleJp: 'カタカナ',
    description: 'Para palabras extranjeras: コーヒー, ホテル, アニメ…',
    color: '#0e7490',
    lessons: KATAKANA,
  },
];

export const KANA_LESSONS: KanaLesson[] = KANA_LINES.flatMap((l) => l.lessons);
export const KANA_LINE_OF: Record<string, KanaLine> = {};
for (const line of KANA_LINES) for (const l of line.lessons) KANA_LINE_OF[l.id] = line;

export const kanaLessonById = (id: string) => KANA_LESSONS.find((l) => l.id === id);

/** Caracteres de las lecciones anteriores de la misma línea. */
export function kanaBefore(id: string): KanaChar[] {
  const line = KANA_LINE_OF[id];
  const idx = line.lessons.findIndex((l) => l.id === id);
  return line.lessons.slice(0, idx).flatMap((l) => l.chars);
}

/** Palabras de esta lección y las anteriores de la misma línea. */
export function kanaWordsUpTo(id: string): KanaWord[] {
  const line = KANA_LINE_OF[id];
  const idx = line.lessons.findIndex((l) => l.id === id);
  return line.lessons.slice(0, idx + 1).flatMap((l) => l.words);
}

/** Lección de kana que toca en una línea (la primera sin completar), o null si está terminada. */
export const nextKanaLesson = (line: KanaLine, completed: Record<string, unknown>) => line.lessons.find((l) => !completed[l.id]) ?? null;

/** Se puede abrir: ya hecha o es la siguiente de su línea. */
export function kanaUnlocked(id: string, completed: Record<string, unknown>): boolean {
  const line = KANA_LINE_OF[id];
  return !!line && (!!completed[id] || nextKanaLesson(line, completed)?.id === id);
}
