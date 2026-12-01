/**
 * «Primeros pasos»: lo mínimo para no perderse si nunca has visto japonés.
 * Cómo se escribe (hiragana, katakana, kanji y romaji), qué se usa en cada
 * situación, cómo se pronuncia, cuándo hablar de forma educada y qué significan
 * los símbolos japoneses de la propia app.
 */
import type { Script } from '../engine/script';

export interface ScriptInfo {
  id: Exclude<Script, 'other'> | 'romaji';
  name: string;
  jp: string;
  sample: string;
  /** Para qué se usa, en una frase. */
  use: string;
  detail: string;
}

export const SCRIPTS: ScriptInfo[] = [
  {
    id: 'hiragana',
    name: 'Hiragana',
    jp: 'ひらがな',
    sample: 'あ い う',
    use: 'La base: gramática y palabras japonesas.',
    detail: 'Unos 46 caracteres de trazo redondeado. Cada uno es una sílaba (か = ka) y suena siempre igual. Casi todo el curso está escrito en hiragana.',
  },
  {
    id: 'katakana',
    name: 'Katakana',
    jp: 'カタカナ',
    sample: 'ア イ ウ',
    use: 'Palabras de otros idiomas y nombres extranjeros.',
    detail: 'Los mismos sonidos que el hiragana, con trazos rectos y angulosos. コーヒー es «café» (del inglés coffee).',
  },
  {
    id: 'kanji',
    name: 'Kanji',
    jp: '漢字',
    sample: '日 人 水',
    use: 'Llevan el significado: cosas, personas, acciones.',
    detail: 'Vienen del chino y cada uno representa una idea. Hay miles, pero no los necesitas para empezar: todo lo que se escribe en kanji también se puede escribir en hiragana.',
  },
  {
    id: 'romaji',
    name: 'Romaji',
    jp: 'ローマ字',
    sample: 'a i u',
    use: 'Letras latinas para ayudarte a leer.',
    detail: 'No es una forma de escribir japonés: es una ayuda para quien aún no lee kana. En la app aparece debajo de cada palabra y puedes quitarlo cuando quieras.',
  },
];

/** Una frase desmontada pieza a pieza. */
export interface Piece {
  text: string;
  /** Lectura en hiragana (solo para kanji). */
  reading?: string;
  ro: string;
  script: Exclude<Script, 'other'>;
  es: string;
}

export const SAMPLE = {
  /** Lo que se lee en voz alta. */
  kana: 'わたしは コーヒーを のみます',
  es: 'Yo bebo café',
  pieces: [
    { text: '私', reading: 'わたし', ro: 'watashi', script: 'kanji', es: '«Yo». Un kanji: lleva el significado.' },
    { text: 'は', ro: 'wa', script: 'hiragana', es: 'Partícula que marca de qué hablas. Se escribe は (ha) pero suena «wa».' },
    { text: 'コーヒー', ro: 'koohii', script: 'katakana', es: '«Café», del inglés coffee: por eso va en katakana. ー alarga la vocal.' },
    { text: 'を', ro: 'o', script: 'hiragana', es: 'Partícula que marca lo que se bebe, se come, se compra…' },
    { text: '飲', reading: 'の', ro: 'no', script: 'kanji', es: 'Raíz del verbo «beber». El significado va en el kanji…' },
    { text: 'みます', ro: 'mimasu', script: 'hiragana', es: '…y la terminación en hiragana. ます es la forma educada del verbo.' },
  ] satisfies Piece[],
};

export interface Situation {
  when: string;
  script: ScriptInfo['id'];
  examples: { jp: string; es: string }[];
  note?: string;
}

/** ¿Qué uso en cada situación? */
export const SITUATIONS: Situation[] = [
  {
    when: 'Partículas y terminaciones de verbos y adjetivos',
    script: 'hiragana',
    examples: [{ jp: 'は・を・に', es: 'partículas' }, { jp: 'です・ます', es: 'terminaciones educadas' }],
    note: 'Siempre en hiragana, aunque el resto de la frase lleve kanji.',
  },
  {
    when: 'No sabes (o no recuerdas) el kanji',
    script: 'hiragana',
    examples: [{ jp: 'がくせい', es: 'estudiante (学生)' }],
    note: 'Siempre es correcto: así escriben los niños y así empieza esta app.',
  },
  {
    when: 'Palabras que vienen de otros idiomas',
    script: 'katakana',
    examples: [{ jp: 'コーヒー', es: 'café' }, { jp: 'ホテル', es: 'hotel' }, { jp: 'アニメ', es: 'anime' }],
  },
  {
    when: 'Tu nombre y otros nombres extranjeros, países',
    script: 'katakana',
    examples: [{ jp: 'マリア', es: 'María' }, { jp: 'スペイン', es: 'España' }, { jp: 'メキシコ', es: 'México' }],
    note: 'Tu nombre se adapta a los sonidos japoneses: Juan es フアン (fuan).',
  },
  {
    when: 'Sonidos y énfasis: onomatopeyas, carteles, manga',
    script: 'katakana',
    examples: [{ jp: 'ドキドキ', es: 'latido del corazón' }],
  },
  {
    when: 'Palabras con significado: personas, cosas, acciones',
    script: 'kanji',
    examples: [{ jp: '学生', es: 'estudiante' }, { jp: '食べます', es: 'como' }, { jp: '水', es: 'agua' }],
    note: 'Es lo habitual en textos de adultos: con kanji se lee más rápido y se evitan confusiones.',
  },
  {
    when: 'Nombres japoneses de personas y lugares',
    script: 'kanji',
    examples: [{ jp: '田中', es: 'Tanaka' }, { jp: '東京', es: 'Tokio' }],
  },
  {
    when: 'Escribir con el teclado del móvil u ordenador',
    script: 'romaji',
    examples: [{ jp: 'nihongo → にほんご → 日本語', es: 'japonés' }],
    note: 'Escribes en letras latinas y el teclado lo convierte. En la app puedes responder así en los ejercicios de escribir.',
  },
];

/** Pronunciación: lo que más despista al principio. */
export const SOUNDS: { title: string; body: string; jp?: string; ro?: string; es?: string }[] = [
  { title: 'Cinco vocales, como en español', body: 'a, i, u, e, o suenan igual que las nuestras. La u final casi no se oye: です (es, soy) se dice «des».', jp: 'です', ro: 'desu', es: 'es, soy' },
  { title: 'は, を y へ cuando son partículas', body: 'Se escriben ha, wo y he, pero suenan «wa», «o» y «e». Por eso こんにちは (hola) termina en «wa».', jp: 'こんにちは', ro: 'konnichiwa', es: 'hola' },
  { title: 'Vocales largas', body: 'Una vocal repetida (おう, いい) o la raya ー del katakana alargan el sonido. Cambia el significado: おばさん (tía) no es おばあさん (abuela).', jp: 'コーヒー', ro: 'koohii', es: 'café' },
  { title: 'La っ pequeña', body: 'Es una pausa corta antes de la consonante siguiente, que en romaji se escribe doble.', jp: 'きって', ro: 'kitte', es: 'sello de correos' },
  { title: 'Las ゃ, ゅ, ょ pequeñas', body: 'Se unen al carácter anterior en una sola sílaba: き + ゃ = きゃ (kya).', jp: 'とうきょう', ro: 'toukyou', es: 'Tokio' },
  { title: 'Sin espacios', body: 'El japonés escrito no separa las palabras. En la app las separamos para que sea más fácil leer.' },
];

/** Educado o de confianza. */
export const REGISTER: { who: string; use: string; example: { jp: string; ro: string; es: string } }[] = [
  {
    who: 'Desconocidos, tiendas, hoteles, el trabajo, gente mayor',
    use: 'Forma educada: です, ます, ございます. Es la que más practica la app y nunca queda mal.',
    example: { jp: 'ありがとうございます', ro: 'arigatou gozaimasu', es: 'Muchas gracias' },
  },
  {
    who: 'Amigos, familia, gente de tu edad con confianza',
    use: 'Forma corta: sin ございます ni ます. Con desconocidos sonaría brusca.',
    example: { jp: 'ありがとう', ro: 'arigatou', es: 'Gracias' },
  },
];

export const REGISTER_TIPS = [
  'Añade さん (san) detrás del nombre de otra persona: たなかさん (señor/a Tanaka). Nunca detrás del tuyo.',
  'No hace falta decir «yo» (わたし) en cada frase: si se entiende, se omite.',
  'すみません sirve para pedir perdón, llamar a alguien y agradecer una molestia.',
];

/** Los símbolos japoneses que aparecen por la app. */
export const SYMBOLS: { jp: string; ro: string; es: string; where: string }[] = [
  { jp: '道', ro: 'michi', es: 'camino', where: 'Ruta' },
  { jp: '話', ro: 'hanashi', es: 'historia, charla', where: 'Historias' },
  { jp: '練', ro: 'ren', es: 'practicar', where: 'Repaso' },
  { jp: '印', ro: 'shirushi', es: 'sello', where: 'Sellos' },
  { jp: '私', ro: 'watashi', es: 'yo', where: 'Perfil' },
  { jp: '今日', ro: 'kyou', es: 'hoy', where: 'Objetivo de hoy' },
  { jp: '復習', ro: 'fukushuu', es: 'repaso', where: 'Frases para repasar' },
  { jp: '連', ro: 'ren', es: 'seguido', where: 'Racha de días' },
  { jp: '済', ro: 'sumi', es: 'hecho', where: 'Día practicado' },
  { jp: '新', ro: 'shin', es: 'nuevo', where: 'Frase o carácter nuevo' },
  { jp: '級・段', ro: 'kyuu, dan', es: 'grado', where: 'Rangos, como en las artes marciales' },
  { jp: '合格', ro: 'goukaku', es: 'aprobado', where: 'Billete de fin de lección' },
  { jp: '満点', ro: 'manten', es: 'nota máxima', where: 'Lección sin fallos' },
  { jp: '訳', ro: 'yaku', es: 'traducción', where: 'Historias' },
  { jp: '選', ro: 'sen', es: 'elegir', where: 'Decisiones en las historias' },
  { jp: '問', ro: 'mon', es: 'pregunta', where: 'Preguntas en las historias' },
];
