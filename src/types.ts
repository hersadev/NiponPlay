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
}

export interface Partner {
  name: string;
  avatar: string;
  /** Voz con la que habla: femenina o masculina. */
  voice?: Voice;
}

export type Voice = 'f' | 'm';

export type Turn =
  | { npc: LineRef }
  | { me: { answer: LineRef; wrong: LineRef[]; hint?: string } };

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
  phrases: Phrase[];
  lessons: Lesson[];
  guide: GuideSection[];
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
  | { type: 'kana'; mode: 'read' | 'find' | 'listen' | 'word'; line: Line; options: string[]; answer: string; phraseId?: string };

export interface KanaChar {
  jp: string;
  ro: string;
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
export const SELF_GRADED: Exercise['type'][] = ['intro', 'kanaIntro', 'match', 'conversation', 'speak'];

/** Ejercicios que se pueden continuar sin hacer nada (solo presentan algo). */
export const PRESENTATION: Exercise['type'][] = ['intro', 'kanaIntro'];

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

export interface Story {
  id: string;
  title: string;
  titleJp: string;
  cover: string;
  summary: string;
  /** Lección que hay que completar para desbloquearla. */
  unlockAfter: string;
  cast: Record<string, StoryCharacter>;
  steps: StoryStep[];
}
