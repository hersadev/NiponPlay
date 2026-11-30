/**
 * Romaji → hiragana, como hace el teclado japonés: «konnichiha» → こんにちは.
 * Sirve para escribir en japonés desde un teclado que no lo tiene.
 */

const TABLE: Record<string, string> = {
  a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お',
  ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
  sa: 'さ', si: 'し', shi: 'し', su: 'す', se: 'せ', so: 'そ',
  ta: 'た', ti: 'ち', chi: 'ち', tu: 'つ', tsu: 'つ', te: 'て', to: 'と',
  na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
  ha: 'は', hi: 'ひ', hu: 'ふ', fu: 'ふ', he: 'へ', ho: 'ほ',
  ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
  ya: 'や', yu: 'ゆ', yo: 'よ',
  ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
  wa: 'わ', wi: 'うぃ', we: 'うぇ', wo: 'を',
  ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
  za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
  da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
  ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
  pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
  va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ',
  fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ',
  kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
  sya: 'しゃ', syu: 'しゅ', syo: 'しょ', sha: 'しゃ', shu: 'しゅ', sho: 'しょ', she: 'しぇ',
  tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ', cha: 'ちゃ', chu: 'ちゅ', cho: 'ちょ', che: 'ちぇ',
  cya: 'ちゃ', cyu: 'ちゅ', cyo: 'ちょ',
  nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
  hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
  mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
  rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
  gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
  ja: 'じゃ', ju: 'じゅ', jo: 'じょ', je: 'じぇ', jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ', zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
  bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
  pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
  thi: 'てぃ', dhi: 'でぃ', tsa: 'つぁ',
  xa: 'ぁ', xi: 'ぃ', xu: 'ぅ', xe: 'ぇ', xo: 'ぉ', la: 'ぁ', li: 'ぃ', lu: 'ぅ', le: 'ぇ', lo: 'ぉ',
  xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ',
  xtu: 'っ', ltu: 'っ', xtsu: 'っ', ltsu: 'っ',
  '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！',
};

const VOWELS = 'aiueo';
const isLetter = (c: string) => c >= 'a' && c <= 'z';

/**
 * Convierte el romaji que haya en el texto (lo demás se deja igual).
 * Con `final: false` (mientras se escribe) no se tocan las letras del final
 * que aún pueden formar una sílaba: «k», «sh», «n»…
 */
export function toKana(input: string, { final = true } = {}): string {
  const s = input.toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    const next = s[i + 1];
    // Consonante doble → っ (kitte → きって); «nn» es ん.
    if (isLetter(c) && c === next && !VOWELS.includes(c) && c !== 'n') {
      out += 'っ';
      i++;
      continue;
    }
    if (c === 't' && next === 'c' && s[i + 2] === 'h') {
      out += 'っ';
      i++;
      continue;
    }
    if (c === 'n') {
      if (next === 'n') {
        // «nn» es ん, salvo que la segunda n empiece sílaba: konnichiwa → こんにちわ.
        const after = s[i + 2];
        const starts = after !== undefined && (VOWELS.includes(after) || after === 'y');
        out += 'ん';
        i += starts ? 1 : 2;
        continue;
      }
      if (next === "'") {
        out += 'ん';
        i += 2;
        continue;
      }
      if (next !== undefined && !VOWELS.includes(next) && next !== 'y') {
        out += 'ん';
        i++;
        continue;
      }
      if (next === undefined && final) {
        out += 'ん';
        i++;
        continue;
      }
    }
    let matched = false;
    for (const len of [4, 3, 2, 1]) {
      const chunk = s.slice(i, i + len);
      if (chunk.length === len && TABLE[chunk]) {
        out += TABLE[chunk];
        i += len;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    // Sílaba a medio escribir al final: se deja hasta que se complete.
    if (!final && isLetter(c) && /^[a-z']*$/.test(s.slice(i)) && s.length - i <= 3) {
      out += s.slice(i);
      break;
    }
    out += input[i];
    i++;
  }
  return out;
}

/** Katakana → hiragana (コーヒー → こーひー). */
export const toHiragana = (s: string) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

const VOWEL_OF: Record<string, string> = {};
for (const [ro, kana] of Object.entries(TABLE)) {
  const last = ro[ro.length - 1];
  if (VOWELS.includes(last) && kana.length) VOWEL_OF[kana[kana.length - 1]] = last;
}
Object.assign(VOWEL_OF, { ゃ: 'a', ゅ: 'u', ょ: 'o', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' });
const VOWEL_KANA: Record<string, string> = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };

/** La raya de vocal larga se convierte en la vocal que alarga: こーひー → こおひい. */
export function expandLongVowels(s: string): string {
  let out = '';
  for (const c of s) {
    const v = c === 'ー' ? VOWEL_OF[out[out.length - 1]] : undefined;
    out += v ? VOWEL_KANA[v] : c;
  }
  return out;
}
