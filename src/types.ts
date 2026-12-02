/** Un fragmento de frase: lo que se muestra en japonés y su lectura en romaji. */
export interface Token {
  jp: string;
  ro: string;
  /** Signo de puntuación: se muestra, pero no es una ficha al construir frases. */
  punct?: boolean;
  /** Significado de la palabra (glosario de las historias). */
  es?: string;
}

/** Una línea en japonés con su traducción. */
export interface Line {
  tokens: Token[];
  es: string;
}

/** Frase que se aprende: tiene id para seguir su progreso. */
export interface Phrase extends Line {
  id: string;
  /** Nota breve de uso que aparece al presentarla. */
  note?: string;
}

/** Referencia a una frase aprendida (por id) o una línea suelta. */
export type LineRef = string | Line;

/** Mini diálogo: alguien te dice algo y eliges la respuesta adecuada. */
export interface Respond {
  npc: LineRef;
  /** Situación en español, opcional. */
  context?: string;
  answer: LineRef;
  wrong: LineRef[];
  phrase?: Practiced;
}

/**
 * Frase del curso que se practica cuando la respuesta es una línea suelta (no un id): acertar
 * o fallar cuenta para su repaso. null si no practica ninguna. Con una línea suelta es
 * obligatorio decidirlo (verify lo exige); con un id sobra.
 */
export type Practiced = string | null;

export interface Partner {
  name: string;
  avatar: string;
  /** Voz con la que habla: femenina o masculina. */
  voice?: Voice;
}

export type Voice = 'f' | 'm';

export type Turn =
  | { npc: LineRef }
  | { me: { answer: LineRef; wrong: LineRef[]; hint?: string; phrase?: Practiced } };

export interface Conversation {
  scene: string;
  partner: Partner;
  turns: Turn[];
}

export interface Lesson {
  id: string;
  title: string;
  kind: 'learn' | 'conversation';
  /** Frases que se presentan en esta lección (ids). */
  phrases?: string[];
  respond?: Respond[];
  conversation?: Conversation;
}

/**
 * El texto de una línea (units/uN.text.ts), que se carga aparte del esqueleto: sus frases,
 * las situaciones de diálogo de cada lección y los turnos de su conversación, por id de lección.
 */
export interface LineText {
  phrases: Phrase[];
  respond: Record<string, Respond[]>;
  turns: Record<string, Turn[]>;
}

export interface GuideSection {
  title: string;
  body: string;
  examples?: { jp: string; ro: string; es: string }[];
}

export interface Unit {
  id: string;
  title: string;
  titleJp: string;
  description: string;
  color: string;
  /** Puntos del JLPT N5 que trabaja la línea (se ven en la ruta y en la guía). */
  n5: string[];
  /** Vacío hasta que se carga el texto de las líneas (loadLines). */
  phrases: Phrase[];
  lessons: Lesson[];
  /* La guía de gramática va aparte: data/guides.ts. */
}

// ---------- Ejercicios generados ----------

export type Exercise =
  | { type: 'intro'; phrase: Phrase }
  | { type: 'pickMeaning'; line: Line; options: string[]; answer: string; phraseId?: string }
  | { type: 'pickJapanese'; es: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'listen'; line: Line; options: Line[]; answer: number; phraseId?: string }
  | { type: 'build'; es: string; line: Line; tiles: Token[]; phraseId?: string }
  | { type: 'fill'; line: Line; blank: number; options: string[]; phraseId?: string }
  /** Dictado: se oye la frase (sin traducción) y se ordenan las fichas. */
  | { type: 'dictation'; line: Line; tiles: Token[]; phraseId?: string }
  /** ¿Verdadero o falso?: ¿la frase significa lo que dice la tarjeta? */
  | { type: 'trueFalse'; line: Line; es: string; answer: boolean; phraseId?: string }
  /** Completa la palabra: falta una palabra con contenido (no una partícula). */
  | { type: 'word'; line: Line; blank: number; options: Token[]; phraseId?: string }
  /** `kana`: parejas kana–romaji (sin romaji debajo del kana, que daría la respuesta). */
  | { type: 'match'; pairs: { jp: Line; es: string; phraseId?: string }[]; kana?: boolean }
  | { type: 'respond'; npc: Line; context?: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'conversation'; conversation: ResolvedConversation }
  /** Escribir la frase con el teclado: en kana, con kanji o en romaji (se convierte solo). */
  | { type: 'write'; line: Line; phraseId?: string }
  /** Decir la frase en voz alta. Si no se puede hablar ahora, se cambia por `fallback`. */
  | { type: 'speak'; line: Line; fallback: Exercise; phraseId?: string }
  /** Presentación de caracteres nuevos de hiragana o katakana. */
  | { type: 'kanaIntro'; chars: KanaChar[]; note?: string }
  /**
   * Práctica de kana. `line` es el carácter o la palabra (con su romaji y significado):
   * - read: se ve el kana y se elige el romaji
   * - find: se ve el romaji y se elige el kana
   * - listen: se oye y se elige el kana
   * - word: se lee una palabra entera y se elige su romaji
   */
  | { type: 'kana'; mode: 'read' | 'find' | 'listen' | 'word'; line: Line; options: string[]; answer: string; phraseId?: string }
  /** Presentación de kanji nuevos: significado, lecturas y una palabra de ejemplo. */
  | { type: 'kanjiIntro'; chars: KanjiInfo[]; note?: string }
  /**
   * Práctica de kanji:
   * - meaning: se ve el kanji y se elige su significado
   * - find: se ve el significado y se elige el kanji
   * - reading: se ve una palabra con kanji y se elige su lectura en kana
   */
  | {
      type: 'kanji';
      mode: 'meaning' | 'find' | 'reading';
      /** Lo que se muestra: el kanji, el significado o la palabra. */
      prompt: string;
      /** Ayuda bajo el enunciado (el significado de la palabra, en `reading`). */
      hint?: string;
      options: string[];
      /** Romaji de cada opción (solo en `reading`), en el mismo orden. */
      optionsRo?: string[];
      answer: string;
      /** Texto de la solución que se enseña al fallar. */
      solution: string;
      phraseId?: string;
    };

export interface KanaChar {
  jp: string;
  ro: string;
}

/** Un kanji con lo que hace falta para presentarlo. */
export interface KanjiInfo {
  jp: string;
  /** Significado en español. */
  es: string;
  /** Lecturas on (de origen chino), en katakana; vacío si no se usan en el N5. */
  on: string;
  /** Lecturas kun (japonesas), en hiragana, con la terminación entre paréntesis. */
  kun: string;
  /** Una palabra del nivel que lo usa. */
  example?: { jp: string; kana: string; ro: string; es: string };
}

export type ResolvedTurn =
  | { npc: Line }
  | { me: { options: Line[]; answer: number; hint?: string; phraseId?: string } };

export interface ResolvedConversation {
  scene: string;
  partner: Partner;
  turns: ResolvedTurn[];
}

/** Ejercicios que no se corrigen con «Comprobar» (se completan solos). */
export const SELF_GRADED: Exercise['type'][] = ['intro', 'kanaIntro', 'kanjiIntro', 'match', 'conversation', 'speak'];

/** Ejercicios que se pueden continuar sin hacer nada (solo presentan algo). */
export const PRESENTATION: Exercise['type'][] = ['intro', 'kanaIntro', 'kanjiIntro'];

// ---------- Historias ----------

export interface StoryCharacter {
  name: string;
  avatar: string;
  voice: Voice;
}

export type StoryStep =
  | { kind: 'line'; who: string; line: Line }
  /** Comprensión lectora: una opción correcta (la primera; se barajan al mostrarlas). */
  | { kind: 'question'; prompt: string; options: string[] }
  /** Decides qué decir: no hay respuesta incorrecta, la historia reacciona. */
  | { kind: 'choice'; prompt: string; options: { say: Line; reply: { who: string; line: Line } }[] };

/** Lo que se ve de una historia en la lista (su portada está en components/StoryCover). */
export interface StoryMeta {
  id: string;
  title: string;
  titleJp: string;
  summary: string;
  /** Lección que hay que completar para desbloquearla. */
  unlockAfter: string;
}

/** El texto de una historia, que se carga al abrirla. */
export interface StoryContent {
  cast: Record<string, StoryCharacter>;
  steps: StoryStep[];
}

export type Story = StoryMeta & StoryContent;
