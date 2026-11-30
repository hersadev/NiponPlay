import type { Line, Phrase, Token } from '../types';

const PUNCT: Record<string, string> = { '、': ',', '。': '.', '？': '?', '！': '!', '…': '…' };

/**
 * Convierte la notación compacta del contenido en fichas.
 * Fichas separadas por espacios, cada una `kana|romaji` o `kana|romaji|significado`
 * (en el significado, `_` hace de espacio); la puntuación va sola:
 *   'はい|hai 、 そう|sou です|desu'
 *   'おにぎり|onigiri|bola_de_arroz を|o|(objeto)'
 */
export function parseTokens(src: string): Token[] {
  return src
    .trim()
    .split(/\s+/)
    .map((raw) => {
      if (raw in PUNCT) return { jp: raw, ro: PUNCT[raw], punct: true };
      const [jp, ro, es] = raw.split('|');
      if (!jp || !ro) throw new Error(`Ficha mal escrita: "${raw}" en "${src}"`);
      return es ? { jp, ro, es: es.replace(/_/g, ' ') } : { jp, ro };
    });
}

export const L = (src: string, es: string): Line => ({ tokens: parseTokens(src), es });

export const P = (id: string, src: string, es: string, note?: string): Phrase => ({
  id,
  tokens: parseTokens(src),
  es,
  ...(note ? { note } : {}),
});

/** Texto japonés tal como se escribe (sin espacios). */
export const jpText = (line: Line) => line.tokens.map((t) => t.jp).join('');

/** Romaji legible: palabras separadas, puntuación pegada. */
export function roText(line: Line): string {
  let out = '';
  for (const t of line.tokens) out += t.punct ? t.ro : (out ? ' ' : '') + t.ro;
  return out;
}

/** Fichas que forman la frase (sin puntuación). */
export const wordTokens = (line: Line) => line.tokens.filter((t) => !t.punct);
