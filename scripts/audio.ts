/**
 * Genera los audios de la app con VOICEVOX y los guarda como MP3 en public/audio/.
 *
 *   docker run --rm -p 50021:50021 voicevox/voicevox_engine:cpu-latest
 *   npm run audio
 *
 * Solo sintetiza lo que falta, borra los audios que ya no se usan y actualiza
 * src/data/audio-manifest.json. Compara la lectura del motor con el romaji del
 * contenido y avisa si no coinciden (p. ej. una は leída «ha» en vez de «wa»).
 *
 * Voces (requieren crédito visible en la app): VOICEVOX:冥鳴ひまり y VOICEVOX:玄野武宏.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { Mp3Encoder, WavHeader } from '@breezystack/lamejs';
import { loadContent } from '../src/data';
import { collectUtterances, type Utterance } from '../src/data/utterances';
import type { Voice } from '../src/types';

// El texto de las líneas va aparte del esqueleto: hay que cargarlo antes de recorrerlo.
await loadContent();

const ENGINE = process.env.VOICEVOX_URL ?? 'http://localhost:50021';
const OUT_DIR = 'public/audio';
const MANIFEST = 'src/data/audio-manifest.json';
const SPEAKERS: Record<Voice, number> = { f: 14, m: 11 }; // 冥鳴ひまり, 玄野武宏
const RATE = 24000;

export const fileFor = (key: string) => createHash('sha1').update(key).digest('hex').slice(0, 12);

/**
 * Pistas de lectura: el texto va solo en kana y a veces el motor no distingue
 * palabras. Estas sustituciones (en kanji) solo afectan a lo que se envía a
 * VOICEVOX; en pantalla se sigue viendo el kana. Si cambias una, borra el audio
 * afectado o usa --force para regenerarlo.
 */
const READING_HINTS: [string, string][] = [
  ['ぼくはけんた', '僕は健太'], // «boku wa kenta», no «boku hake nta»
  ['ではなします', 'で話します'], // «de hanashimasu», no «de wa nashimasu»
  ['はちがつ', '八月'], // «hachigatsu», no «wachigatsu»
  ['つぎはしぶや', '次は渋谷'], // «tsugi wa shibuya», no «tsugi ha shibuya»
  ['これにはいって', 'これに入って'], // «kore ni haitte», no «kore ni wa itte»
  ['きのうはねなかった', '昨日は寝なかった'], // «kinou wa nenakatta», no «kinou hane nakatta»
  ['ほけんにはいって', '保険に入って'], // «hoken ni haitte», no «hoken ni waitte»
  ['ほかのいろは', 'ほかの色は'], // «iro wa», no «iroha»
  ['ふくろはいりません', '袋は要りません'], // «fukuro wa irimasen», no «fukuro hairimasen»
  ['はははせんせい', '母は先生'], // «haha wa sensei», no «wawa ha sensei»
  ['ははです', '母です'], // «haha desu», no «wawa desu»
  ['ちちはかいしゃいん', '父は会社員'], // «chichi wa kaishain», no «chichi ha kaishain»
  ['ちちはいしゃ', '父は医者'], // «chichi wa isha», no «chichi ha isha»
];
/** Pistas para un texto entero (una palabra suelta), cuando cambiar un trozo estropearía otros (はは y あはは). */
const EXACT_HINTS: Record<string, string> = {
  はは: '母', // «haha», no «wawa»
};
const engineText = (text: string) => EXACT_HINTS[text] ?? READING_HINTS.reduce((t, [from, to]) => t.split(from).join(to), text);

async function synthesize(u: Utterance): Promise<{ mp3: Uint8Array; kana: string }> {
  const speaker = SPEAKERS[u.voice];
  const qRes = await fetch(`${ENGINE}/audio_query?speaker=${speaker}&text=${encodeURIComponent(engineText(u.text))}`, { method: 'POST' });
  if (!qRes.ok) throw new Error(`audio_query ${qRes.status} para «${u.text}»`);
  const query = await qRes.json();
  Object.assign(query, {
    speedScale: 0.95,
    intonationScale: 1.15,
    prePhonemeLength: 0.08,
    postPhonemeLength: 0.12,
    outputSamplingRate: RATE,
    outputStereo: false,
  });
  const sRes = await fetch(`${ENGINE}/synthesis?speaker=${speaker}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(query),
  });
  if (!sRes.ok) throw new Error(`synthesis ${sRes.status} para «${u.text}»`);
  const wav = await sRes.arrayBuffer();
  // readHeader existe en la librería aunque su .d.ts no lo declare.
  const header = (WavHeader as unknown as { readHeader(v: DataView): { dataOffset: number; dataLen: number } }).readHeader(new DataView(wav));
  const pcm = new Int16Array(wav, header.dataOffset, header.dataLen / 2);
  const enc = new Mp3Encoder(1, RATE, 48);
  const chunks: Uint8Array[] = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const buf = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (buf.length) chunks.push(new Uint8Array(buf));
  }
  const end = enc.flush();
  if (end.length) chunks.push(new Uint8Array(end));
  const mp3 = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
  let o = 0;
  for (const c of chunks) {
    mp3.set(c, o);
    o += c.length;
  }
  return { mp3, kana: query.kana as string };
}

// ---------- Comprobación de lectura ----------
const KANA: Record<string, string> = {
  ア: 'a', イ: 'i', ウ: 'u', エ: 'e', オ: 'o', カ: 'ka', キ: 'ki', ク: 'ku', ケ: 'ke', コ: 'ko', ガ: 'ga', ギ: 'gi', グ: 'gu', ゲ: 'ge', ゴ: 'go',
  サ: 'sa', シ: 'shi', ス: 'su', セ: 'se', ソ: 'so', ザ: 'za', ジ: 'ji', ズ: 'zu', ゼ: 'ze', ゾ: 'zo', タ: 'ta', チ: 'chi', ツ: 'tsu', テ: 'te', ト: 'to',
  ダ: 'da', ヂ: 'ji', ヅ: 'zu', デ: 'de', ド: 'do', ナ: 'na', ニ: 'ni', ヌ: 'nu', ネ: 'ne', ノ: 'no', ハ: 'ha', ヒ: 'hi', フ: 'fu', ヘ: 'he', ホ: 'ho',
  バ: 'ba', ビ: 'bi', ブ: 'bu', ベ: 'be', ボ: 'bo', パ: 'pa', ピ: 'pi', プ: 'pu', ペ: 'pe', ポ: 'po', マ: 'ma', ミ: 'mi', ム: 'mu', メ: 'me', モ: 'mo',
  ヤ: 'ya', ユ: 'yu', ヨ: 'yo', ラ: 'ra', リ: 'ri', ル: 'ru', レ: 're', ロ: 'ro', ワ: 'wa', ヲ: 'o', ン: 'n', ヴ: 'vu',
};
const SMALL: Record<string, string> = { ャ: 'ya', ュ: 'yu', ョ: 'yo', ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o' };

function kanaToRomaji(kana: string): string {
  const chars = [...kana.replace(/['/_、。？！?!\s]/g, '')];
  let out = '';
  let geminate = false;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (ch === 'ッ') {
      geminate = true;
      continue;
    }
    let r = KANA[ch] ?? '';
    const next = chars[i + 1];
    if (next && SMALL[next]) {
      const small = SMALL[next];
      // シャ → sha, チョ → cho, ジュ → ju; キョ → kyo; ファ → fa, ティ → ti
      r = ['shi', 'chi', 'ji'].includes(r) && small.startsWith('y') ? r.slice(0, -1) + small.slice(1) : r.slice(0, -1) + small;
      i++;
    }
    if (geminate && r) r = (r.startsWith('ch') ? 't' : r[0]) + r;
    geminate = false;
    out += r;
  }
  return out;
}
const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '').replace(/ou/g, 'oo').replace(/ei/g, 'ee').replace(/nb/g, 'mb').replace(/np/g, 'mp');

// ---------- Programa ----------
async function main() {
  const version = await fetch(`${ENGINE}/version`).then((r) => r.text()).catch(() => null);
  if (!version) {
    console.error(`No encuentro VOICEVOX en ${ENGINE}. Arráncalo con:\n  docker run --rm -p 50021:50021 voicevox/voicevox_engine:cpu-latest`);
    process.exit(1);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const utterances = collectUtterances();
  const manifest: Record<string, string> = {};
  const todo = utterances.filter((u) => {
    manifest[u.key] = fileFor(u.key);
    return !existsSync(`${OUT_DIR}/${manifest[u.key]}.mp3`) || process.argv.includes('--force');
  });
  console.log(`VOICEVOX ${version} · ${utterances.length} audios, ${todo.length} por generar`);

  const warnings: string[] = [];
  let done = 0;
  for (const u of todo) {
    const { mp3, kana } = await synthesize(u);
    writeFileSync(`${OUT_DIR}/${manifest[u.key]}.mp3`, mp3);
    const heard = norm(kanaToRomaji(kana));
    if (heard !== norm(u.romaji)) warnings.push(`  «${u.text}» (${u.voice}): esperado ${norm(u.romaji)}, el motor lee ${heard}`);
    if (++done % 25 === 0 || done === todo.length) process.stdout.write(`\r  ${done}/${todo.length}`);
  }
  if (todo.length) process.stdout.write('\n');

  const used = new Set(Object.values(manifest).map((f) => `${f}.mp3`));
  const orphans = readdirSync(OUT_DIR).filter((f) => f.endsWith('.mp3') && !used.has(f));
  orphans.forEach((f) => unlinkSync(`${OUT_DIR}/${f}`));
  if (orphans.length) console.log(`Borrados ${orphans.length} audios que ya no se usan`);

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  const prev = existsSync(MANIFEST) ? readFileSync(MANIFEST, 'utf8') : '';
  const next = JSON.stringify(sorted, null, 0).replace(/,"/g, ',\n"') + '\n';
  if (prev !== next) writeFileSync(MANIFEST, next);

  if (warnings.length) {
    console.log(`\n⚠ ${warnings.length} lecturas distintas del romaji (revisa si alguna está mal pronunciada):`);
    console.log(warnings.join('\n'));
  }
  console.log('✓ Audios al día');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
