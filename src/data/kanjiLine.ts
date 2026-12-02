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

/**
 * Esqueleto de una estación: sus kanji y sus palabras (solo cómo se escriben), que es lo que
 * necesitan la ruta y el repaso. Significados, lecturas, palabras completas y notas están en
 * kanjiText.ts, que se carga aparte y rellena estos mismos objetos (loadKanji).
 */
const lesson = (id: string, title: string, kanji: string, words: string): KanjiLesson => ({
  id,
  title,
  chars: [...kanji].map((jp) => ({ jp, es: '', on: '', kun: '' })),
  words: words.split(' ').map((jp) => ({ jp, kana: '', ro: '', es: '' })),
});

const N5: KanjiLesson[] = [
  lesson('kj1', 'Números del 1 al 10', '一二三四五六七八九十', '一つ 二つ 七つ 十一 二十 三十 四十 五十 六十 八十 九十'),
  lesson('kj2', 'Los días de la semana', '日月火水木金土', '水 木 火 お金 一月 八月 三日 土日'),
  lesson('kj3', 'Dinero y horas', '百千万円年時分半', '五百円 三千 一万 三時 九時半 十分 一年'),
  lesson('kj4', 'Personas', '人男女子父母友先', '人 女の子 男の子 三人 友だち 先月 父 母'),
  lesson('kj5', 'Estudiar', '生学校本語名前何', '先生 学生 学校 日本 日本語 本 名前 何'),
  lesson('kj6', '¿Dónde está?', '上下中外左右後午', '上 下 中 外 右 左 午前 午後'),
  lesson('kj7', 'En la estación', '東西南北口出入駅', '東口 西口 南口 北口 出口 入口 駅'),
  lesson('kj8', 'Naturaleza', '山川天気雨花', '山 川 天気 雨 花 花火 火山'),
  lesson('kj9', 'Verbos I', '行来見聞食飲読書', '行く 来る 見る 聞く 食べる 飲む 読む 書く 来年 来月'),
  lesson('kj10', 'Verbos II', '話言買休立会', '話す 言う 買う 休む 立つ 会う 会話 休日'),
  lesson('kj11', 'Adjetivos', '大小高安新古長白多少', '大きい 小さい 高い 安い 新しい 古い 長い 白い 多い 少し 大学'),
  lesson('kj12', 'El día a día', '今毎週電車社店道', '今 毎日 今日 今週 毎週 電車 電話 車 会社 店 道'),
];

const N4: KanjiLesson[] = [
  lesson('k4-1', 'La familia', '兄姉弟妹家族親私自者', '兄 姉 弟 妹 家族 親 私 自分 学者'),
  lesson('k4-2', 'Estaciones y momentos del día', '春夏秋冬朝昼夕夜暑寒', '春 夏休み 秋 冬 毎朝 昼 夕べ 夜 暑い 寒い 今朝'),
  lesson('k4-3', 'Fechas y planes', '曜明去早度映画計', '月曜日 日曜日 明日 去年 早い 今度 映画 時計 明るい'),
  lesson('k4-4', 'Colores y cuerpo', '赤青黒色体頭顔首手足', '赤い 青い 黒い 色 体 頭 顔 首 手 足'),
  lesson('k4-5', 'Ciudades y lugares', '町村市区県都京場所屋', '町 村 市場 区 県 東京 京都 場所 所 本屋'),
  lesson('k4-6', 'Edificios', '館院室堂門図病医銀', '図書館 病院 医者 図書室 食堂 門 銀行 病気 映画館'),
  lesson('k4-7', 'Comida', '飯肉牛魚茶料理味菜野', 'ご飯 牛肉 牛 魚 お茶 料理 味 野菜 朝ご飯 昼ご飯'),
  lesson('k4-8', 'Ropa y objetos', '服紙物品洋着切持用不', '洋服 手紙 買い物 食べ物 品物 着る 切手 持つ 用 不安'),
  lesson('k4-9', 'Estudiar', '教習勉強字漢英文問題', '教える 習う 勉強 強い 漢字 英語 文字 問題 教室 文'),
  lesson('k4-10', 'Moverse', '歩走乗運動転通送帰起', '歩く 走る 乗る 運転 動く 自転車 通う 送る 帰る 起きる 運動'),
  lesson('k4-11', 'Verbos de cada día', '住使作借貸待洗働始終', '住む 住所 使う 作る 借りる 貸す 待つ 洗う 働く 始める 終わる'),
  lesson('k4-12', 'Pensar y sentir', '思考知心意好楽悪急特', '思う 考える 知る 心 意味 好き 楽しい 悪い 急ぐ 特に'),
  lesson('k4-13', 'Sonido, luz y mundo', '音歌声写真光風世界発', '音楽 歌う 声 写真 光 風 世界 出発 真ん中'),
  lesson('k4-14', 'Trabajo y viajes', '旅員仕事業産工研究質', '旅行 会社員 店員 仕事 事 工業 お土産 研究 質問 工場'),
  lesson('k4-15', 'Cómo es', '暗重軽短低弱近遠広同', '暗い 重い 軽い 短い 低い 弱い 近い 遠い 広い 同じ'),
  lesson('k4-16', 'Naturaleza y animales', '犬鳥海空地池森林田方', '犬 小鳥 海 空 地図 池 森 林 田中 夕方'),
  lesson('k4-17', 'Más palabras útiles', '有元代台力別開売答試', '有名 元気 時代 台所 力 別 開ける 売る 答え 入試'),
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
    description: 'Los kanji del JLPT N5: significado, lecturas y palabras que ya conoces. El JLPT es el examen oficial de japonés; el N5 es su primer nivel. Mejor después del hiragana.',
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

let loading: Promise<void> | null = null;
let ready = false;
export const kanjiReady = () => ready;

/** Carga los significados, lecturas, palabras y notas de las estaciones de kanji y los pone en su sitio. */
export function loadKanji(): Promise<void> {
  loading ??= import('./kanjiText').then(
    ({ default: text }) => {
      if (ready) return;
      for (const l of KANJI_LESSONS) {
        const t = text[l.id];
        if (!t) continue;
        l.chars.forEach((c, i) => Object.assign(c, t.chars[i]));
        l.words.forEach((w, i) => Object.assign(w, t.words[i]));
        if (t.note) l.note = t.note;
      }
      ready = true;
    },
    (e) => {
      loading = null; // sin conexión: se reintenta la próxima vez
      throw e;
    },
  );
  return loading;
}
