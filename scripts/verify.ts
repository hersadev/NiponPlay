/**
 * Valida el contenido y la lógica sin abrir la app:
 *   - ids, traducciones únicas y referencias entre frases y lecciones
 *   - genera cada lección con muchas semillas y comprueba que cada ejercicio tiene solución única
 *   - casos de racha (protectores, días saltados)
 *   - simula un recorrido completo, día a día, comprobando XP y logros
 * Uso: npm run verify
 */
import { LESSONS, lineLetter, linesReady, loadContent, loadLines, PHRASES, UNITS, phrasesBefore, resolve } from '../src/data';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { jpText, wordTokens } from '../src/data/line';
import { addDays, dayKey, diffDays } from '../src/engine/dates';
import { INTERVALS, isDue, MAX_BOX, reschedule } from '../src/engine/srs';
import { learnedWords, matchesQuery, phraseSearchText, wordSearchText } from '../src/engine/vocab';
import { GLOSSARY } from '../src/data/glossary';
import { buildChallenge, buildLesson, buildLineExam, buildPractice, EXAM_LENGTH, isCorrect, PARTICLES } from '../src/engine/lessonBuilder';
import { CHALLENGE_LENGTH } from '../src/engine/sizes';
import { DAILY_PHRASES, SEASON } from '../src/data/daily';
import { loadGuide } from '../src/data/guides';
import { dailyPick, isEvent, nextCountdown, spanDays, spokenLine } from '../src/engine/daily';
import { applyChallengeWin, CHALLENGE_COOLDOWN_DAYS, challengeStatus, type Milestone } from '../src/engine/progress';
import { cleanName, greeting, personalize, sessionCheer, streakCheer, type CheerEvent } from '../src/engine/cheer';
import { FREEZE_EVERY, MAX_FREEZES } from '../src/engine/streak';
import { SELF_GRADED } from '../src/types';
import { hintXpLoss } from '../src/engine/xp';
import { applySession, duePhrases, examLine, initialProgress, migrate, nextReview, type Progress } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { registerActivity, reconcile, emptyStreak, type StreakState } from '../src/engine/streak';
import { reminderText, streakAtRisk } from '../src/engine/reminder';
import type { Exercise, LineRef, Practiced } from '../src/types';
import { loadStory, STORIES } from '../src/data/stories';
import { FULL_STORIES } from '../src/data/stories/all';
import { collectUtterances } from '../src/data/utterances';
import { existsSync, readFileSync } from 'node:fs';
import { importProgress } from '../src/services/storage';
import { KANJI, kanjiOf, readingOf, rubyParts } from '../src/data/kanji';
import { KANA_LESSONS, KANA_LINES, kanaWordsUpTo } from '../src/data/kana';
import { buildKanaLesson } from '../src/engine/kanaBuilder';
import { isKanji, KANJI_LESSONS, KANJI_LINE_OF, KANJI_LINES, kanjiReady, kanjiUnlocked } from '../src/data/kanjiLine';
import KANJI_TEXT from '../src/data/kanjiText';
import { buildKanjiLesson } from '../src/engine/kanjiBuilder';
import { CURIOSITIES } from '../src/data/curiosities';
import { KIT, KIT_CARDS } from '../src/data/kit';
import { reviewIds } from '../src/engine/reviewItems';
import { applyStats } from '../src/engine/progress';
import { backupDue, BACKUP_EVERY_DAYS, lastBackupLabel } from '../src/engine/backup';
import { buildCuriosityPractice } from '../src/engine/curiosityBuilder';
import { expandLongVowels, toHiragana, toKana } from '../src/engine/romaji';
import { matchesLine, spokenMatches } from '../src/engine/answer';
import { L, roText } from '../src/data/line';
import { writable } from '../src/engine/lessonBuilder';
import type { Line, Token } from '../src/types';
import { katakanaWords, scriptOf, scriptRuns } from '../src/engine/script';
import { SAMPLE, SITUATIONS } from '../src/data/basics';
import { BACKGROUNDS, contrastRatio, inkFor, MIN_CONTRAST, textOn } from '../src/engine/contrast';

let errors = 0;
let checks = 0;
function check(cond: unknown, msg: string) {
  checks++;
  if (!cond) {
    errors++;
    console.error('  ✗ ' + msg);
  }
}

// ---------- 0. Carga por partes ----------
// La app arranca con el esqueleto de las líneas, la lista de historias y sin guías: lo demás
// se carga aparte. Aquí se comprueba que cada parte encaja con su esqueleto.
console.log('• Carga por partes');
check(!linesReady() && Object.keys(PHRASES).length === 0, 'el texto de las líneas no debería estar cargado al arrancar');
for (const u of UNITS) {
  const text = (await import(`../src/data/units/${u.id}.text.ts`)).default as import('../src/types').LineText;
  const learn = new Set(u.lessons.filter((l) => l.kind === 'learn').map((l) => l.id));
  const convs = new Set(u.lessons.filter((l) => l.kind === 'conversation').map((l) => l.id));
  check(Object.keys(text.respond).every((id) => learn.has(id)), `${u.id}.text: respuestas para una lección que no existe o no es de aprender`);
  check([...convs].every((id) => text.turns[id]?.length) && Object.keys(text.turns).every((id) => convs.has(id)), `${u.id}.text: diálogos que no encajan con las conversaciones de la línea`);
  const own = new Set(text.phrases.map((p) => p.id));
  check(u.lessons.flatMap((l) => l.phrases ?? []).every((id) => own.has(id)), `${u.id}: una lección presenta frases que no están en ${u.id}.text`);
}
// Las estaciones de kanji: el texto debe traer los mismos kanji y palabras, en el mismo orden.
check(!kanjiReady() && KANJI_LESSONS.every((l) => l.chars.every((c) => !c.es)) && Object.keys(KANJI).length === 0, 'el texto del kanji no debería estar cargado al arrancar');
for (const l of KANJI_LESSONS) {
  const t = KANJI_TEXT[l.id];
  check(!!t, `${l.id}: falta su texto en kanjiText.ts`);
  if (!t) continue;
  check(t.chars.map((c) => c.jp).join('') === l.chars.map((c) => c.jp).join(''), `${l.id}: los kanji de kanjiText.ts no coinciden con los del esqueleto (kanjiLine.ts)`);
  check(t.words.map((w) => w.jp).join(' ') === l.words.map((w) => w.jp).join(' '), `${l.id}: las palabras de kanjiText.ts no coinciden con las del esqueleto (kanjiLine.ts)`);
}
check(Object.keys(KANJI_TEXT).every((id) => KANJI_LESSONS.some((l) => l.id === id)), 'kanjiText.ts tiene texto para una estación que no existe');
await loadContent();
await loadContent(); // dos veces no debe duplicar nada
await loadLines();
check(linesReady() && UNITS.every((u) => u.phrases.length > 0), 'el texto de las líneas no se ha cargado');
check(kanjiReady() && KANJI_LESSONS.every((l) => l.chars.every((c) => c.es) && l.words.every((w) => w.kana && w.es)), 'el texto del kanji no se ha cargado');
check(Object.keys(KANJI).length > 100, 'la tabla de escritura con kanji no se ha cargado');
for (const st of STORIES) {
  const full = await loadStory(st.id);
  check(full && full.steps.length > 0 && full.title === st.title, `${st.id}: no se carga su texto`);
  check(existsSync(`src/assets/covers/${st.id}.svg`), `${st.id}: falta su portada (src/assets/covers/${st.id}.svg)`);
}

// ---------- 1. Contenido ----------
console.log('• Contenido');
const ids = new Set<string>();
const es = new Map<string, string>();
const jp = new Map<string, string>();
for (const unit of UNITS) {
  for (const p of unit.phrases) {
    check(!ids.has(p.id), `id repetido: ${p.id}`);
    ids.add(p.id);
    check(p.id.startsWith(unit.id + '-'), `${p.id} debería empezar por ${unit.id}-`);
    check(!es.has(p.es), `traducción repetida «${p.es}» en ${p.id} y ${es.get(p.es)}`);
    es.set(p.es, p.id);
    const j = jpText(p);
    check(!jp.has(j), `japonés repetido «${j}» en ${p.id} y ${jp.get(j)}`);
    jp.set(j, p.id);
    for (const t of p.tokens) check(/^[a-z]+$/.test(t.ro) || t.punct, `romaji raro «${t.ro}» en ${p.id}`);
  }
}

const introducedIn = new Map<string, string>();
for (const l of LESSONS) for (const id of l.phrases ?? []) {
  check(PHRASES[id], `${l.id} presenta una frase que no existe: ${id}`);
  check(!introducedIn.has(id), `${id} se presenta dos veces (${introducedIn.get(id)} y ${l.id})`);
  introducedIn.set(id, l.id);
}
for (const id of ids) check(introducedIn.has(id), `la frase ${id} no se presenta en ninguna lección`);

function checkRef(ref: LineRef, known: Set<string>, where: string) {
  if (typeof ref !== 'string') return;
  check(PHRASES[ref], `${where}: frase inexistente ${ref}`);
  check(known.has(ref), `${where}: usa ${ref} antes de haberla enseñado`);
}

/** Una respuesta suelta no tiene estadística propia: dice qué frase practica (o null si ninguna). */
function checkPracticed(answer: LineRef, practiced: Practiced | undefined, known: Set<string>, where: string) {
  if (typeof answer === 'string') return check(practiced === undefined, `${where}: phrase sobra si la respuesta es un id`);
  check(practiced !== undefined, `${where}: la respuesta suelta necesita phrase (la frase que practica, o null)`);
  if (practiced) checkRef(practiced, known, where);
}

for (const l of LESSONS) {
  const known = new Set([...phrasesBefore(l.id), ...(l.phrases ?? [])]);
  if (l.kind === 'learn') {
    check((l.phrases ?? []).length >= 2, `${l.id}: una lección necesita al menos 2 frases`);
    for (const [i, r] of (l.respond ?? []).entries()) {
      const where = `${l.id} respond#${i}`;
      [r.npc, r.answer, ...r.wrong].forEach((x) => checkRef(x, known, where));
      const opts = [r.answer, ...r.wrong].map((x) => jpText(resolve(x)));
      check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
      check(r.wrong.length >= 1, `${where}: necesita al menos una opción incorrecta`);
      checkPracticed(r.answer, r.phrase, known, where);
    }
  } else {
    const c = l.conversation!;
    check(c.turns.some((t) => 'me' in t), `${l.id}: la conversación no tiene turnos del alumno`);
    for (const [i, t] of c.turns.entries()) {
      const where = `${l.id} turno ${i}`;
      if ('npc' in t) checkRef(t.npc, known, where);
      else {
        [t.me.answer, ...t.me.wrong].forEach((x) => checkRef(x, known, where));
        const opts = [t.me.answer, ...t.me.wrong].map((x) => jpText(resolve(x)));
        check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
        checkPracticed(t.me.answer, t.me.phrase, known, where);
      }
    }
  }
}
for (const u of UNITS) {
  check(u.lessons.at(-1)?.kind === 'conversation', `${u.id}: debería terminar con una conversación`);
  check((await loadGuide(u.id)).length >= 2, `${u.id}: la guía está vacía`);
  check(u.n5.length >= 2 && new Set(u.n5).size === u.n5.length, `${u.id}: faltan puntos del JLPT N5 o están repetidos`);
}

// ---------- 1b. Historias ----------
console.log('• Historias');
const storyIds = new Set<string>();
for (const st of FULL_STORIES) {
  check(!storyIds.has(st.id), `historia repetida: ${st.id}`);
  storyIds.add(st.id);
  check(LESSONS.some((l) => l.id === st.unlockAfter), `${st.id}: unlockAfter ${st.unlockAfter} no existe`);
  check(st.cast.alex && st.cast.narrador, `${st.id}: faltan alex o narrador en el reparto`);
  const glossed = (line: { tokens: { punct?: boolean; es?: string; jp: string }[] }, where: string) => {
    for (const t of line.tokens) check(t.punct || t.es, `${where}: la palabra «${t.jp}» no tiene significado`);
  };
  st.steps.forEach((step, i) => {
    const where = `${st.id} paso ${i}`;
    if (step.kind === 'line') {
      check(st.cast[step.who], `${where}: personaje desconocido ${step.who}`);
      glossed(step.line, where);
    } else if (step.kind === 'question') {
      check(step.options.length >= 3 && new Set(step.options).size === step.options.length, `${where}: pregunta con opciones escasas o repetidas`);
    } else {
      check(step.options.length >= 2, `${where}: una decisión necesita al menos dos opciones`);
      for (const o of step.options) {
        check(st.cast[o.reply.who], `${where}: personaje desconocido ${o.reply.who}`);
        glossed(o.say, where);
        glossed(o.reply.line, where);
      }
    }
  });
  check(st.steps.filter((x) => x.kind === 'question').length >= 2, `${st.id}: pocas preguntas de comprensión`);
}

// ---------- 1c. Audios ----------
console.log('• Audios');
const manifest = existsSync('src/data/audio-manifest.json') ? (JSON.parse(readFileSync('src/data/audio-manifest.json', 'utf8')) as Record<string, string>) : {};
const missing = collectUtterances().filter((u) => !manifest[u.key] || !existsSync(`public/audio/${manifest[u.key]}.mp3`));
// Alex, el protagonista, tiene que sonar con las dos voces (se elige en el perfil).
{
  const keys = new Set(collectUtterances().map((u) => u.key));
  for (const st of FULL_STORIES)
    for (const step of st.steps)
      if (step.kind === 'line' && step.who === 'alex')
        check(['f', 'm'].every((v) => keys.has(`${v}:${jpText(step.line)}`)), `${st.id}: falta una voz de Alex para «${jpText(step.line)}»`);
}
check(missing.length === 0, `faltan ${missing.length} audios (p. ej. «${missing[0]?.text}»): arranca VOICEVOX y ejecuta npm run audio`);

// ---------- 1d. Kanji ----------
console.log('• Kanji');
const allTokens: Token[] = [];
const addLine = (l: Line) => allTokens.push(...l.tokens.filter((t) => !t.punct));
Object.values(PHRASES).forEach(addLine);
for (const l of LESSONS) {
  for (const r of l.respond ?? []) [r.npc, r.answer, ...r.wrong].forEach((x) => addLine(resolve(x)));
  for (const t of l.conversation?.turns ?? []) ('npc' in t ? [t.npc] : [t.me.answer, ...t.me.wrong]).forEach((x) => addLine(resolve(x)));
}
for (const st of FULL_STORIES)
  for (const step of st.steps) {
    if (step.kind === 'line') addLine(step.line);
    if (step.kind === 'choice') step.options.forEach((o) => [o.say, o.reply.line].forEach(addLine));
  }
for (const c of KIT_CARDS) addLine(resolve(c.line));
for (const [key, value] of Object.entries(KANJI)) {
  const kana = key.split('#')[0];
  if (value) {
    check(readingOf(value) === kana, `kanji: «${value}» se lee «${readingOf(value)}», no «${kana}»`);
    check(rubyParts(value).every((part) => !part.ruby || /^[\u3400-\u9fff々]+$/.test(part.text)), `kanji: «${value}» lleva lectura sobre algo que no es kanji`);
  }
  const used = allTokens.some((t) => (key.includes('#') ? `${t.jp}#${t.es}` === key : t.jp === kana));
  check(used, `kanji: «${key}» no aparece en ninguna frase ni historia`);
}
check(allTokens.some((t) => kanjiOf(t) === null && t.jp === 'ゆき' && t.es === 'Yuki'), 'kanji: el nombre Yuki debería quedarse en kana');

// ---------- 1d bis. Kit de viaje ----------
console.log('• Kit de viaje');
{
  const kitIds = new Set<string>();
  const kitJp = new Set<string>();
  for (const sec of KIT) {
    check(sec.cards.length >= 3, `kit ${sec.id}: pocas tarjetas`);
    for (const c of sec.cards) {
      check(!kitIds.has(c.id), `kit: id repetido ${c.id}`);
      kitIds.add(c.id);
      check(typeof c.line !== 'string' || c.id === c.line, `kit: ${c.id} debería llamarse como la frase ${c.line}`);
      check(typeof c.line !== 'string' || !!PHRASES[c.line], `kit: ${c.id} usa una frase que no existe`);
      check(typeof c.line === 'string' || c.id.startsWith('kit-'), `kit: ${c.id} debería empezar por kit-`);
      const line = resolve(c.line);
      const jp = jpText(line).replace(/。$/, '');
      check(!kitJp.has(jp), `kit: la frase «${jp}» está dos veces`);
      kitJp.add(jp);
      check(typeof c.line === 'string' || !Object.values(PHRASES).some((p) => jpText(p) === jp), `kit: ${c.id} repite una frase del curso; usa su id`);
      for (const t of line.tokens) check(t.punct || /^[a-z]+$/.test(t.ro), `kit: romaji raro «${t.ro}» en ${c.id}`);
    }
  }
}

// ---------- 1e. Kana ----------
console.log('• Kana');
const kanaIds = new Set<string>();
const sameSound = (jp: string, ro: string) => {
  const reading = toKana(ro);
  const written = expandLongVowels(toHiragana(jp));
  // ぢ/づ se escriben «ji»/«zu» (suenan como じ/ず) y を se escribe «wo».
  return reading === written || reading.replace(/じ/g, 'ぢ') === written || reading.replace(/ず/g, 'づ') === written;
};
for (const line of KANA_LINES) {
  const learned = new Set<string>();
  const wordRo = new Set<string>();
  for (const lesson of line.lessons) {
    check(!kanaIds.has(lesson.id) && !LESSONS.some((l) => l.id === lesson.id), `kana: id repetido ${lesson.id}`);
    kanaIds.add(lesson.id);
    check(lesson.words.length >= 3, `${lesson.id}: necesita al menos 3 palabras`);
    for (const c of lesson.chars) {
      check(!learned.has(c.jp), `${lesson.id}: ${c.jp} ya se presentó antes`);
      check(sameSound(c.jp, c.ro), `${lesson.id}: ${c.jp} no se lee «${c.ro}»`);
      [...c.jp].forEach((x) => learned.add(x));
    }
    [...(lesson.extras ?? '')].forEach((x) => learned.add(x));
    for (const w of lesson.words) {
      const unknown = [...w.jp].filter((x) => !learned.has(x));
      check(!unknown.length, `${lesson.id}: «${w.jp}» usa ${unknown.join(' ')} antes de aprenderlo`);
      check(sameSound(w.jp, w.ro), `${lesson.id}: «${w.jp}» no se lee «${w.ro}»`);
      check(!wordRo.has(w.ro), `${lesson.id}: la palabra «${w.ro}» está repetida en la línea`);
      wordRo.add(w.ro);
    }
  }
}

// ---------- 1e2. Kanji del N5 ----------
console.log('• Kanji del N5');
{
  const learned = new Set<string>();
  const meanings = new Set<string>();
  const wordJp = new Set<string>();
  for (const lesson of KANJI_LESSONS) {
    check(!kanaIds.has(lesson.id) && !LESSONS.some((l) => l.id === lesson.id), `kanji: id repetido ${lesson.id}`);
    kanaIds.add(lesson.id);
    check(lesson.words.length >= 3, `${lesson.id}: necesita al menos 3 palabras`);
    for (const c of lesson.chars) {
      check(isKanji(c.jp) && c.jp.length === 1, `${lesson.id}: «${c.jp}» no es un kanji`);
      check(!learned.has(c.jp), `${lesson.id}: ${c.jp} ya se presentó antes`);
      check(!meanings.has(c.es), `${lesson.id}: el significado «${c.es}» se repite en la línea`);
      check(!c.on || /^[\u30a0-\u30ff・]+$/.test(c.on), `${lesson.id}: la lectura on de ${c.jp} debe ir en katakana`);
      check(!c.kun || /^[\u3040-\u309f・()]+$/.test(c.kun), `${lesson.id}: la lectura kun de ${c.jp} debe ir en hiragana`);
      check(c.on || c.kun, `${lesson.id}: ${c.jp} no tiene lecturas`);
      learned.add(c.jp);
      meanings.add(c.es);
      check(lesson.words.some((w) => w.jp.includes(c.jp)), `${lesson.id}: ninguna palabra de la estación usa ${c.jp}`);
    }
    for (const w of lesson.words) {
      const unknown = [...w.jp].filter((x) => isKanji(x) && !learned.has(x));
      check(!unknown.length, `${lesson.id}: «${w.jp}» usa ${unknown.join(' ')} antes de aprenderlo`);
      check(toKana(w.ro) === w.kana && /^[\u3040-\u309f]+$/.test(w.kana), `${lesson.id}: «${w.kana}» no se lee «${w.ro}»`);
      // Lo que va en kana dentro de la palabra (okurigana) tiene que estar en su lectura.
      check([...w.jp].filter((x) => !isKanji(x)).every((x) => w.kana.includes(x)), `${lesson.id}: el kana de «${w.jp}» no aparece en «${w.kana}»`);
      check(!wordJp.has(w.jp), `${lesson.id}: la palabra «${w.jp}» está repetida en la línea`);
      wordJp.add(w.jp);
    }
  }
}

// ---------- 1e2b. Romaji sin macrones ----------
// El curso escribe las vocales largas como se teclean (ou, uu): sin ō ni ū en ningún texto.
{
  const { readdirSync, statSync } = await import('node:fs');
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => (statSync(`${dir}/${f}`).isDirectory() ? walk(`${dir}/${f}`) : /\.(ts|tsx)$/.test(f) ? [`${dir}/${f}`] : []));
  for (const file of walk('src')) {
    const bad = /[āīūēō]/i.exec(readFileSync(file, 'utf8'));
    check(!bad, `romaji: ${file} usa «${bad?.[0]}»; escribe las vocales largas como ou / uu`);
  }
}

// ---------- 1e3. Curiosidades ----------
console.log('• Curiosidades');
{
  const ids = new Set<string>();
  const wordEs = new Set<string>();
  const wordJp = new Set<string>();
  for (const c of CURIOSITIES) {
    check(!ids.has(c.id) && !kanaIds.has(c.id) && !LESSONS.some((l) => l.id === c.id) && !STORIES.some((st) => st.id === c.id), `curiosidad: id repetido ${c.id}`);
    ids.add(c.id);
    check(c.body.length >= 1 && c.body.every((p) => p.length > 40), `${c.id}: el texto está vacío o es muy corto`);
    check(c.words.length >= 4, `${c.id}: necesita al menos 4 palabras`);
    for (const w of c.words) {
      check(/^[a-z]+$/.test(w.ro) && sameSound(w.jp, w.ro), `${c.id}: «${w.jp}» no se lee «${w.ro}»`);
      check(!wordEs.has(w.es), `${c.id}: el significado «${w.es}» ya está en otra curiosidad`);
      check(!wordJp.has(w.jp), `${c.id}: la palabra «${w.jp}» ya está en otra curiosidad`);
      wordEs.add(w.es);
      wordJp.add(w.jp);
    }
  }
}

// ---------- 1e3b. Portada de presentación ----------
// index.html lleva una portada estática (para los buscadores) con cifras y la lista de líneas.
console.log('• Portada');
{
  const html = readFileSync('index.html', 'utf8');
  for (const [n, label] of [[UNITS.length, 'líneas'], [LESSONS.length, 'lecciones'], [Object.keys(PHRASES).length, 'frases'], [STORIES.length, 'historias']] as const)
    check(html.includes(`<b>${n}</b> ${label}`), `portada: la cifra de ${label} no es ${n} (index.html)`);
  const listed = [...html.matchAll(/<li><b>([A-Z]{1,2})<\/b> ([^<]+)<\/li>/g)].map((m) => `${m[1]} ${m[2]}`);
  check(listed.join('|') === UNITS.map((u, i) => `${lineLetter(i)} ${u.title}`).join('|'), `portada: la lista de líneas de index.html no coincide con las líneas (${listed.length} de ${UNITS.length})`);
  check(['landing/leccion.jpg', 'landing/ruta.jpg', 'landing/historia.jpg'].every((f) => existsSync(`public/${f}`) && html.includes(f)), 'portada: falta alguna captura en public/landing');
  check(/<h1>[^<]*japonés[^<]*<\/h1>/i.test(html), 'portada: el título principal debería hablar de aprender japonés');
}

// ---------- 1e4. Lo del día ----------
console.log('• Lo del día');
{
  const ids = new Set<string>();
  /** El romaji suena como la lectura (las partículas は, を y へ se escriben wa, o y e). */
  const soundsLike = (jp: string, ro: string) => {
    const norm = (k: string) => expandLongVowels(toHiragana(k)).replace(/[、。！？・\s]/g, '').replace(/は/g, 'わ').replace(/を/g, 'お').replace(/へ/g, 'え');
    return norm(readingOf(jp)) === norm(toKana(ro.replace(/[\s,.!?]/g, '')));
  };
  const checkText = (where: string, t: { jp: string; ro: string; es: string }) => {
    check(soundsLike(t.jp, t.ro), `${where}: «${t.jp}» no se lee «${t.ro}» (${toKana(t.ro.replace(/[\s,.!?]/g, ''))})`);
    check(rubyParts(t.jp).every((p) => p.ruby || ![...p.text].some(isKanji)), `${where}: «${t.jp}» tiene kanji sin lectura`);
    check(/^[a-z ,.!?]+$/.test(t.ro) && t.es.length > 1, `${where}: romaji o traducción vacíos o raros`);
    check(jpText(spokenLine(t)).length > 0, `${where}: no hay texto para la voz`);
  };
  for (const item of [...SEASON, ...DAILY_PHRASES]) {
    check(!ids.has(item.id), `del día: id repetido ${item.id}`);
    ids.add(item.id);
    checkText(item.id, item);
    if (item.say) checkText(`${item.id} (se dice)`, item.say);
    check(item.note.length >= 40 && item.note.length <= 260, `${item.id}: la nota debería tener entre 40 y 260 caracteres (${item.note.length})`);
    check(!!item.emoji, `${item.id}: falta el emoji`);
  }
  for (const item of SEASON) {
    check(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.from) && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.to), `${item.id}: fechas mal escritas`);
    check(spanDays(item) >= 1 && spanDays(item) <= 120, `${item.id}: el periodo dura ${spanDays(item)} días`);
    check(!item.countdown || isEvent(item), `${item.id}: solo las fiestas llevan cuenta atrás`);
  }
  // Todos los días hay algo, y cada mes tiene algo de temporada.
  for (const year of [2027, 2028]) {
    const seasonMonths = new Set<string>();
    for (let d = `${year}-01-01`; d.startsWith(String(year)); d = addDays(d, 1)) {
      const pick = dailyPick(d);
      check(!!pick.item, `del día: nada el ${d}`);
      if (pick.kind !== 'phrase') seasonMonths.add(d.slice(5, 7));
    }
    check(seasonMonths.size === 12, `del día: hay meses sin nada de temporada en ${year}`);
  }
  // Las frases del día no se repiten en un mes.
  for (const month of ['2027-01', '2027-06', '2027-12']) {
    const seen: string[] = [];
    for (let d = `${month}-01`; d.startsWith(month); d = addDays(d, 1)) {
      const pick = dailyPick(d);
      if (pick.kind === 'phrase') seen.push(pick.item.id);
    }
    check(new Set(seen).size === seen.length, `del día: se repite una frase en ${month}`);
  }
  check(dailyPick('2026-12-31').item.id === 'oomisoka' && dailyPick('2027-01-01').item.id === 'shougatsu', 'del día: Nochevieja y Año Nuevo');
  check(dailyPick('2026-12-01').item.id === 'shiwasu', 'del día: el 1 de diciembre debería salir 師走');
  check(nextCountdown('2026-12-01')?.item.id === 'oomisoka' && nextCountdown('2026-12-01')?.days === 30, 'del día: cuenta atrás a Nochevieja');
  check(nextCountdown('2026-12-31')?.item.id === 'shougatsu' && nextCountdown('2026-12-31')?.days === 1, 'del día: en Nochevieja, mañana es Año Nuevo');
}

// ---------- 1f. Romaji y respuestas libres ----------
console.log('• Escribir y hablar');
for (const [ro, kana] of [
  ['konnichiha', 'こんにちは'], ['konnichiwa', 'こんにちわ'], ['kitte', 'きって'], ['matcha', 'まっちゃ'], ['onna', 'おんな'],
  ['kon\'ya', 'こんや'], ['shinbun', 'しんぶん'], ['ko-hi-', 'こーひー'], ['gakkou', 'がっこう'], ['jisho', 'じしょ'], ['WATASHI', 'わたし'],
])
  check(toKana(ro) === kana, `romaji: «${ro}» da «${toKana(ro)}», no «${kana}»`);
check(toKana('kon', { final: false }) === 'こn' && toKana('sh', { final: false }) === 'sh', 'romaji: lo que se está escribiendo no debe convertirse a medias');
const greet = L('わたし|watashi は|wa がくせい|gakusei です|desu 。', 'Soy estudiante');
for (const ok of ['わたしはがくせいです', '私は学生です。', 'watashihagakuseidesu', 'わたしわ がくせい です', 'ワタシハガクセイデス'])
  check(matchesLine(greet, ok), `respuesta libre: «${ok}» debería valer`);
for (const bad of ['わたしはせんせいです', 'わたしはがくせい', 'がくせいです', ''])
  check(!matchesLine(greet, bad), `respuesta libre: «${bad}» no debería valer`);
check(matchesLine(L('ごひゃく|gohyaku えん|en です|desu', ''), '500円です'), 'respuesta libre: los números en cifras deben valer');
check(spokenMatches(greet, ['えーと', '私は学生です']), 'hablar: debe valer si alguna transcripción coincide');
check(!spokenMatches(greet, ['私は先生です']), 'hablar: otra palabra no debe valer');

console.log('• Primeros pasos');
check(scriptOf('あ') === 'hiragana' && scriptOf('ア') === 'katakana' && scriptOf('学') === 'kanji' && scriptOf('a') === 'other' && scriptOf('・') === 'other', 'escritura: scriptOf');
check(
  JSON.stringify(scriptRuns('私はコーヒーを飲みます').map((r) => r.text)) === JSON.stringify(['私', 'は', 'コーヒー', 'を', '飲', 'みます']),
  'escritura: scriptRuns debe separar por sistema (con ー dentro del katakana)',
);
check(katakanaWords(L('アレックス|arekkusu です|desu 。', '')).join() === 'アレックス', 'escritura: katakanaWords');
check(katakanaWords(L('こーひー|koohii です|desu', '')).length === 0, 'escritura: ー en hiragana no es katakana');
for (const p of SAMPLE.pieces) {
  const runs = scriptRuns(p.text);
  check(runs.length === 1 && runs[0].script === p.script, `primeros pasos: «${p.text}» no es ${p.script}`);
}
check(SAMPLE.pieces.map((p) => p.reading ?? p.text).join('') === SAMPLE.kana.replaceAll(' ', ''), 'primeros pasos: la lectura de la frase de ejemplo no coincide');
for (const sit of SITUATIONS) {
  for (const e of sit.examples) {
    const scripts = new Set(scriptRuns(e.jp).map((r) => r.script));
    const ok =
      sit.script === 'katakana' ? scripts.has('katakana') && !scripts.has('hiragana') && !scripts.has('kanji')
      : sit.script === 'hiragana' ? scripts.has('hiragana') && !scripts.has('katakana') && !scripts.has('kanji')
      : sit.script === 'kanji' ? scripts.has('kanji')
      : true;
    check(ok, `primeros pasos: el ejemplo «${e.jp}» no está en ${sit.script}`);
  }
}

// ---------- 2. Generación de lecciones ----------
console.log('• Generación de ejercicios');
function correctValue(ex: Exercise): unknown {
  switch (ex.type) {
    case 'pickMeaning': return ex.answer;
    case 'pickJapanese': case 'listen': case 'respond': return ex.answer;
    case 'fill': case 'word': return ex.line.tokens[ex.blank].jp;
    case 'build': case 'dictation': return wordTokens(ex.line);
    case 'trueFalse': case 'kana': case 'kanji': return ex.answer;
    case 'write': return jpText(ex.line);
    default: return undefined;
  }
}

function checkExercise(ex: Exercise, where: string) {
  check(isCorrect(ex, correctValue(ex)), `${where} ${ex.type}: la solución no se acepta`);
  switch (ex.type) {
    case 'pickMeaning':
      check(new Set(ex.options).size === ex.options.length && ex.options.length >= 3, `${where} pickMeaning: opciones repetidas o escasas`);
      check(ex.options.filter((o) => o !== ex.answer).every((o) => !isCorrect(ex, o)), `${where}: otra opción también es correcta`);
      break;
    case 'pickJapanese':
    case 'listen':
    case 'respond': {
      const texts = ex.options.map(jpText);
      check(new Set(texts).size === texts.length, `${where} ${ex.type}: opciones repetidas`);
      check(ex.answer >= 0 && ex.answer < ex.options.length, `${where} ${ex.type}: índice de respuesta inválido`);
      break;
    }
    case 'fill':
      check(ex.line.tokens[ex.blank].jp in PARTICLES, `${where} fill: el hueco no es una partícula`);
      check(new Set(ex.options).size === ex.options.length, `${where} fill: opciones repetidas`);
      break;
    case 'word': {
      const answer = ex.line.tokens[ex.blank].jp;
      const opts = ex.options.map((o) => o.jp);
      check(new Set(opts).size === opts.length && opts.length === 3, `${where} word: opciones repetidas o escasas`);
      check(opts.includes(answer) && !(answer in PARTICLES), `${where} word: falta la respuesta o es una partícula`);
      check(opts.filter((o) => o !== answer).every((o) => !isCorrect(ex, o)), `${where} word: otra opción también es correcta`);
      // Ningún distractor puede formar otra frase del curso.
      for (const o of opts.filter((x) => x !== answer)) {
        const alt = ex.line.tokens.map((t, i) => (i === ex.blank ? o : t.jp)).join('');
        check(!Object.values(PHRASES).some((p) => jpText(p) === alt), `${where} word: «${alt}» también es una frase del curso`);
      }
      break;
    }
    case 'trueFalse':
      check(ex.answer === (ex.es === ex.line.es), `${where} trueFalse: la respuesta no cuadra con la tarjeta`);
      check(!isCorrect(ex, !ex.answer), `${where} trueFalse: las dos respuestas valen`);
      check(ex.answer || !Object.values(PHRASES).some((p) => p.es === ex.es && jpText(p) === jpText(ex.line)), `${where} trueFalse: traducción falsa que en realidad es válida`);
      break;
    case 'dictation':
    case 'build': {
      const need = wordTokens(ex.line).map((t) => t.jp);
      const have = ex.tiles.map((t) => t.jp);
      check(need.every((t) => have.includes(t)), `${where} build: faltan fichas`);
      check(have.length > need.length, `${where} build: no hay fichas de distracción`);
      break;
    }
    case 'write': {
      check(writable(ex.line), `${where} write: frase demasiado larga para escribirla`);
      check(isCorrect(ex, roText(ex.line)), `${where} write: no se acepta en romaji`);
      const words = wordTokens(ex.line);
      check(!isCorrect(ex, words.slice(0, -1).map((t) => t.jp).join('')), `${where} write: se acepta la frase incompleta`);
      check(!Object.values(PHRASES).some((p) => jpText(p) !== jpText(ex.line) && isCorrect(ex, jpText(p))), `${where} write: otra frase también se acepta`);
      break;
    }
    case 'speak':
      check(!SELF_GRADED.includes(ex.fallback.type) && ex.fallback.type !== 'speak', `${where} speak: la alternativa debe corregirse`);
      checkExercise(ex.fallback, `${where}>alternativa`);
      break;
    case 'kana': {
      check(new Set(ex.options).size === ex.options.length && ex.options.length >= 3, `${where} kana: opciones repetidas o escasas`);
      check(ex.options.includes(ex.answer), `${where} kana: falta la respuesta`);
      if (ex.mode === 'find' || ex.mode === 'listen') {
        // Ninguna otra opción puede leerse igual (じ/ぢ, ず/づ).
        const ro = ex.line.tokens[0].ro;
        const all = KANA_LESSONS.flatMap((l) => l.chars);
        check(ex.options.filter((o) => o !== ex.answer).every((o) => all.find((c) => c.jp === o)?.ro !== ro), `${where} kana: dos opciones se leen igual`);
      }
      break;
    }
    case 'kanji':
      check(new Set(ex.options).size === ex.options.length && ex.options.length >= 3, `${where} kanji: opciones repetidas o escasas`);
      check(ex.options.includes(ex.answer), `${where} kanji: falta la respuesta`);
      check(ex.mode !== 'reading' || ex.optionsRo?.length === ex.options.length, `${where} kanji: faltan los romaji de las opciones`);
      if (ex.mode === 'meaning') {
        // Ninguna otra opción puede ser el significado de este mismo kanji.
        const all = KANJI_LESSONS.flatMap((l) => l.chars);
        check(ex.options.filter((o) => o !== ex.answer).every((o) => all.find((c) => c.es === o)?.jp !== ex.prompt), `${where} kanji: dos opciones valen`);
      }
      break;
    case 'match':
      check(ex.pairs.length >= 3, `${where} match: pocas parejas`);
      check(new Set(ex.pairs.map((p) => p.es)).size === ex.pairs.length, `${where} match: parejas ambiguas`);
      break;
  }
}

let generated = 0;
for (const l of LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const all = seed % 4 === 0;
    const exs = buildLesson(l, { audio: seed % 2 === 0, speak: all, write: seed % 4 !== 1, rng: seeded(seed) });
    check(exs.length > 0, `${l.id}: lección vacía`);
    if (l.kind === 'learn') check(exs.length >= 8 && exs.length <= 26, `${l.id}: ${exs.length} ejercicios (esperado 8–26)`);
    if (l.kind === 'learn' && all) check(exs.some((e) => e.type === 'speak'), `${l.id}: falta el ejercicio de hablar`);
    // Producir: con el teclado activado, dos frases para escribir si hay dos que quepan.
    if (l.kind === 'learn' && seed % 4 !== 1 && (l.phrases ?? []).filter((id) => writable(PHRASES[id])).length >= 2)
      check(exs.filter((e) => e.type === 'write').length === 2, `${l.id}: deberían salir dos ejercicios de escribir`);
    exs.forEach((ex, i) => checkExercise(ex, `${l.id}#${i}`));
    generated += exs.length;
  }
}
const allDone = Object.fromEntries(LESSONS.map((l) => [l.id, true]));
for (let seed = 1; seed <= 40; seed++) {
  const exs = buildPractice(allDone, {}, { audio: true, speak: true, write: true, rng: seeded(seed) });
  check(exs.length >= 8, `práctica: solo ${exs.length} ejercicios`);
  exs.forEach((ex, i) => checkExercise(ex, `práctica#${i}`));
  generated += exs.length;
}
check(buildPractice({}, {}, { audio: false }).length === 0, 'la práctica sin lecciones debería estar vacía');

// Desafío del omamori: incluso con solo la primera lección hecha
for (const done of [{ 'u1-l1': true }, allDone]) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildChallenge(done, {}, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === CHALLENGE_LENGTH, `desafío: ${exs.length} preguntas (esperadas ${CHALLENGE_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak'), 'desafío: no debe pedir escribir ni hablar');
    check(exs.every((ex) => !SELF_GRADED.includes(ex.type)), 'desafío: solo preguntas corregibles');
    exs.forEach((ex, i) => checkExercise(ex, `desafío#${i}`));
    generated += exs.length;
  }
}
check(buildChallenge({}, {}, { audio: false }).length === 0, 'el desafío sin lecciones debería estar vacío');

// Examen de línea: preguntas de tocar sobre las frases de la línea, repartidas entre sus lecciones
for (const unit of UNITS) {
  const own = new Set(unit.lessons.flatMap((l) => l.phrases ?? []));
  const withPhrases = unit.lessons.filter((l) => l.phrases?.length);
  for (let seed = 1; seed <= 20; seed++) {
    const exs = buildLineExam(unit, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === EXAM_LENGTH, `examen ${unit.id}: ${exs.length} preguntas (esperadas ${EXAM_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak' && !SELF_GRADED.includes(ex.type)), `examen ${unit.id}: solo preguntas de tocar`);
    // Las situaciones de diálogo pueden responderse con frases de líneas anteriores.
    const asked = exs.map((ex) => (ex.type !== 'respond' && 'phraseId' in ex ? ex.phraseId : undefined)).filter((id): id is string => !!id);
    check(asked.every((id) => own.has(id)), `examen ${unit.id}: pregunta frases de otra línea`);
    check(withPhrases.length > EXAM_LENGTH || withPhrases.every((l) => l.phrases!.some((id) => asked.includes(id))), `examen ${unit.id}: alguna lección se queda sin preguntas`);
    exs.forEach((ex, i) => checkExercise(ex, `examen ${unit.id}#${i}`));
    generated += exs.length;
  }
}

// Lecciones de kana
for (const l of KANA_LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildKanaLesson(l, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length >= 8 && exs.length <= 26, `${l.id}: ${exs.length} ejercicios (esperado 8–26)`);
    check(exs.filter((e) => e.type === 'kanaIntro').flatMap((e) => (e.type === 'kanaIntro' ? e.chars : [])).length === l.chars.length, `${l.id}: no se presentan todos los caracteres`);
    check(exs.some((e) => e.type === 'kana' && e.mode === 'word'), `${l.id}: no hay palabras para leer`);
    check(exs.every((e) => e.type !== 'kana' || e.mode !== 'word' || kanaWordsUpTo(l.id).some((w) => w.jp === e.line.tokens[0].jp)), `${l.id}: palabra de otra lección`);
    exs.forEach((ex, i) => checkExercise(ex, `${l.id}#${i}`));
    generated += exs.length;
  }
}

// Estaciones de kanji
for (const l of KANJI_LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildKanjiLesson(l, { rng: seeded(seed) });
    check(exs.length >= 8 && exs.length <= 26, `${l.id}: ${exs.length} ejercicios (esperado 8–26)`);
    check(exs.filter((e) => e.type === 'kanjiIntro').flatMap((e) => (e.type === 'kanjiIntro' ? e.chars : [])).length === l.chars.length, `${l.id}: no se presentan todos los kanji`);
    check(exs.some((e) => e.type === 'kanji' && e.mode === 'reading'), `${l.id}: no hay palabras para leer`);
    exs.forEach((ex, i) => checkExercise(ex, `${l.id}#${i}`));
    generated += exs.length;
  }
}

// Práctica de las curiosidades
for (const c of CURIOSITIES) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildCuriosityPractice(c, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length >= 8 && exs.length <= 26, `${c.id}: ${exs.length} ejercicios (esperado 8–26)`);
    check(exs.filter((e) => e.type === 'intro').length === c.words.length, `${c.id}: no se presentan todas las palabras`);
    exs.forEach((ex, i) => checkExercise(ex, `${c.id}#${i}`));
    generated += exs.length;
  }
}

// ---------- 3. Rachas ----------
console.log('• Rachas');
const D0 = '2026-01-01';
const dayN = (n: number) => addDays(D0, n);
let s = emptyStreak();
s = registerActivity(s, dayN(0)).streak;
check(s.current === 1, 'primer día: racha 1');
check(!registerActivity(s, dayN(0)).extended, 'segunda lección del mismo día no suma');
s = registerActivity(s, dayN(1)).streak;
check(s.current === 2, 'día siguiente: racha 2');
check(reconcile(s, dayN(3)).lost === 2, 'saltar un día sin omamori pierde la racha');
check(registerActivity(s, dayN(3)).streak.current === 1, 'tras perderla, vuelve a 1');
for (let d = 2; d < FREEZE_EVERY; d++) s = registerActivity(s, dayN(d)).streak;
check(FREEZE_EVERY === 18, 'el omamori por racha debe darse cada 18 días');
check(s.current === 18 && s.freezes === 1, `18 días: racha 18 y un omamori (hay ${s.current}/${s.freezes})`);
const last = dayN(FREEZE_EVERY - 1);
const frozen = reconcile(s, addDays(last, 2));
check(frozen.usedFreezes === 1 && frozen.streak.current === 18 && frozen.streak.freezes === 0, 'un día saltado gasta el omamori');
check(registerActivity(s, addDays(last, 2)).streak.current === 19, 'el omamori mantiene la racha al volver');
check(reconcile(s, addDays(last, 3)).lost === 18, 'dos días saltados con un omamori pierden la racha');
check(registerActivity(s, addDays(last, 60)).streak.best === 18, 'la mejor racha se conserva');
{
  let z = emptyStreak();
  for (let d = 0; d < FREEZE_EVERY; d++) z = registerActivity(z, dayN(d), false).streak;
  check(z.current === 18 && z.freezes === 0, 'sin las líneas A y B la racha de 18 días no da omamori');
}

// Omamori por desafío: líneas A y B, solo sin omamori activos, uno cada 4 días, fallo bloquea el día
{
  let pr: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 0, 10, 12);
  const rec = { times: 1, best: 1, firstAt: '', lastAt: '' };
  check(challengeStatus(pr, 5, at) === 'locked', 'sin las líneas A y B el desafío debe estar bloqueado');
  check(!applyChallengeWin(pr, at).earned, 'sin las líneas A y B no se puede ganar un omamori');
  pr = { ...pr, completed: Object.fromEntries(UNITS[0].lessons.map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'locked', 'con solo la línea A el desafío sigue bloqueado');
  pr = { ...pr, completed: Object.fromEntries([...UNITS[0].lessons, ...UNITS[1].lessons].map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'available', 'con las líneas A y B el desafío está disponible');

  const won = applyChallengeWin(pr, at);
  check(won.earned && won.progress.streak.freezes === 1, 'superar el desafío da un omamori');
  check(won.progress.counters.challenges === 1 && won.progress.achievements['guardian'], 'el sello del guardián no se desbloquea');
  pr = won.progress;
  check(challengeStatus(pr, 5, at) === 'hasOmamori', 'con un omamori activo no se puede hacer el desafío');
  check(!applyChallengeWin(pr, at).earned, 'con un omamori activo no se gana otro con el desafío');

  // Se gasta el omamori: aun así hay que esperar 4 días desde que se ganó
  pr = { ...pr, streak: { ...pr.streak, freezes: 0 } };
  check(CHALLENGE_COOLDOWN_DAYS === 4, 'la espera del desafío debe ser de 4 días');
  for (let d = 0; d < 4; d++) check(challengeStatus(pr, 5, new Date(2026, 0, 10 + d, 9)) === 'cooldown', `día +${d}: el desafío debe seguir en espera`);
  check(challengeStatus(pr, 5, new Date(2026, 0, 14, 9)) === 'available', 'a los 4 días vuelve a estar disponible');
  check(!applyChallengeWin(pr, new Date(2026, 0, 12, 9)).earned, 'durante la espera no se gana un omamori');

  const failed: Progress = { ...pr, challengeFailedOn: '2026-01-14' };
  check(challengeStatus(failed, 5, new Date(2026, 0, 14, 20)) === 'failedToday', 'tras fallar no se puede repetir el mismo día');
  check(challengeStatus(failed, 5, new Date(2026, 0, 15, 9)) === 'available', 'al día siguiente se puede volver a intentar');

  // Con la racha se puede llegar a 3, nunca más
  let st: StreakState = { ...emptyStreak(), freezes: MAX_FREEZES, current: 35, best: 35, lastDay: '2026-02-01' };
  st = registerActivity(st, '2026-02-02').streak; // día 36: múltiplo de 18
  check(st.freezes === MAX_FREEZES && MAX_FREEZES === 3, 'la racha no puede pasar de 3 omamori');
}

// ---------- 4. Recorrido completo ----------
console.log('• Recorrido completo');
let p: Progress = { ...initialProgress(), onboarded: true };
let day = '2026-02-01';
const reached: Milestone[] = [];
for (const [i, l] of LESSONS.entries()) {
  if (i > 0 && i % 2 === 0) day = addDays(day, 1);
  const [y, m, d] = day.split('-').map(Number);
  const r = applySession(p, {
    kind: l.kind,
    lessonId: l.id,
    graded: 10,
    mistakes: i % 3 === 0 ? 0 : 1,
    phrases: Object.fromEntries((l.phrases ?? []).map((id) => [id, { seen: 2, wrong: 0 }])),
    finishedAt: new Date(y, m - 1, d, 18),
  });
  check(r.summary.xp > 0, `${l.id}: no da XP`);
  const unit = UNITS.find((u) => u.lessons.includes(l))!;
  const closesUnit = unit.lessons.at(-1) === l;
  check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id) === closesUnit, `${l.id}: hito de línea ${closesUnit ? 'que falta' : 'antes de tiempo'}`);
  reached.push(...r.summary.milestones);
  p = r.progress;
}
for (const st of STORIES) {
  const r = applySession(p, { kind: 'story', lessonId: st.id, graded: 3, mistakes: 0, phrases: {}, finishedAt: new Date(`${day}T19:00:00`) });
  reached.push(...r.summary.milestones);
  p = r.progress;
}
check(reached.filter((m) => m.kind === 'unit').length === UNITS.length, 'cada línea debe celebrarse una vez');
check(reached.filter((m) => m.kind === 'route').length === 1 && reached.filter((m) => m.kind === 'stories').length === 1, 'la ruta y las historias deben celebrarse una vez');
check(!reached.some((m) => m.kind === 'kanaLine'), 'sin hacer kana no debe celebrarse el kana');
// Saltar líneas con el examen: de una en una, celebrando cada línea, y sus frases entran en el repaso.
{
  let q: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 11, 1, 18);
  for (const unit of UNITS.slice(0, 3)) {
    check(examLine(q.completed)?.id === unit.id, `examen: la línea que se puede saltar debería ser ${unit.id}`);
    const pending = unit.lessons.filter((l) => !q.completed[l.id]).map((l) => l.id);
    const first = unit.lessons.find((l) => l.phrases?.length)!.phrases![0];
    const r = applySession(q, { kind: 'exam', skipLessons: pending, graded: 12, mistakes: 1, phrases: { [first]: { seen: 1, wrong: 1 } }, finishedAt: at });
    check(unit.lessons.every((l) => r.progress.completed[l.id]?.skipped), `examen ${unit.id}: no marca la línea como saltada`);
    check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id), `examen ${unit.id}: no se celebra la línea`);
    check(r.summary.xp > 0 && r.progress.counters.lessons === q.counters.lessons, `examen ${unit.id}: puntos o contador de lecciones mal`);
    const ids = unit.lessons.flatMap((l) => l.phrases ?? []);
    check(ids.every((id) => r.progress.stats[id]?.due), `examen ${unit.id}: hay frases sin calendario de repaso`);
    check(r.progress.stats[first].due === addDays(dayKey(at), 1), `examen ${unit.id}: lo fallado debería repasarse mañana`);
    const dueSoon = duePhrases(r.progress, addDays(dayKey(at), 3)).filter((id) => ids.includes(id));
    check(dueSoon.length <= Math.ceil(ids.length / 2), `examen ${unit.id}: demasiados repasos el mismo día (${dueSoon.length} de ${ids.length})`);
    q = r.progress;
  }
  // Hacer de verdad una lección saltada le quita la marca y cuenta como hecha una vez.
  const l = LESSONS[0];
  const r = applySession(q, { kind: l.kind, lessonId: l.id, graded: 10, mistakes: 0, phrases: {}, finishedAt: at });
  check(!r.progress.completed[l.id].skipped && r.progress.completed[l.id].times === 1 && r.progress.completed[l.id].best === 1, 'hacer una lección saltada debería quitarle la marca');
  check(examLine(allDone) === null, 'con todo hecho no hay examen');
  const onlyConversations = Object.fromEntries(UNITS[0].lessons.filter((l) => l.phrases?.length).map((l) => [l.id, true]));
  check(UNITS[0].lessons.some((l) => !l.phrases?.length) ? examLine(onlyConversations) === null : true, 'no se ofrece examen para saltar solo conversaciones');
}
// Repetir una lección ya hecha no vuelve a celebrar nada.
check(!applySession(p, { kind: LESSONS[0].kind, lessonId: LESSONS[0].id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() }).summary.milestones.length, 'repetir una lección no es un hito');
// Repetir lo mismo da menos puntos: la mitad desde la tercera vez, y en el repaso si no había nada pendiente.
{
  const lesson = LESSONS.find((l) => l.kind === 'learn')!;
  let q: Progress = { ...initialProgress(), onboarded: true };
  const xps: number[] = [];
  for (let i = 0; i < 4; i++) {
    const r = applySession(q, { kind: 'learn', lessonId: lesson.id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() });
    xps.push(r.summary.xp);
    q = r.progress;
  }
  check(xps[0] === xps[1] && xps[2] < xps[1] && xps[2] === xps[3] && xps[2] > 0, `repetir una lección: puntos ${xps.join(', ')}`);
  const id = lesson.phrases![0];
  const today = new Date();
  const due = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), -1) } } };
  const notDue = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), 3) } } };
  const practice = (from: Progress) => applySession(from, { kind: 'practice', graded: 5, mistakes: 0, phrases: { [id]: { seen: 1, wrong: 0 } }, finishedAt: today }).summary;
  check(!practice(due).reduced && practice(notDue).reduced && practice(notDue).xp < practice(due).xp, 'el repaso sin frases pendientes debe dar menos puntos');
  // Pistas al escribir: cada una resta un tercio de lo que vale ese ejercicio.
  const withHints = (hints: number) => applySession(q, { kind: 'learn', lessonId: lesson.id, graded: 3, mistakes: 0, hints, phrases: {}, finishedAt: today }).summary;
  const base = withHints(0);
  check(base.hintXp === 0, 'sin pistas no se pierden puntos');
  check(withHints(1).xp === base.xp - Math.ceil(base.xp / 9) && withHints(1).hintXp > 0, `una pista de tres preguntas debe restar un noveno: ${withHints(1).xp} de ${base.xp}`);
  check(withHints(9).xp === 0 && withHints(9).hintXp === base.xp, 'todas las pistas en todas las preguntas dejan la sesión sin puntos');
  check(hintXpLoss(15, 25, 1) === 1 && hintXpLoss(15, 25, 0) === 0 && hintXpLoss(0, 25, 3) === 0, 'una sola pista cuesta al menos un punto');
}
// Las parejas y las conversaciones llevan la frase de cada pareja o respuesta, para el repaso.
for (const l of LESSONS) {
  for (const ex of buildLesson(l, { audio: false, write: false, speak: false, rng: seeded(LESSONS.indexOf(l) + 1) })) {
    if (ex.type === 'match') check(ex.pairs.every((pr) => pr.phraseId), `${l.id}: pareja sin frase`);
    if (ex.type === 'conversation') {
      const expected = l.conversation!.turns.flatMap((t) => ('me' in t ? [typeof t.me.answer === 'string' ? t.me.answer : (t.me.phrase ?? undefined)] : []));
      const got = ex.conversation.turns.flatMap((t) => ('me' in t ? [t.me.phraseId] : []));
      check(JSON.stringify(got) === JSON.stringify(expected), `${l.id}: turnos sin su frase`);
    }
  }
}
{
  let k: Progress = { ...initialProgress(), onboarded: true };
  const hira = KANA_LINES[0];
  for (const l of hira.lessons) {
    const r = applySession(k, { kind: 'learn', lessonId: l.id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() });
    check(r.summary.kana, `${l.id}: debe contar como lección de kana`);
    check(r.summary.milestones.some((m) => m.kind === 'kanaLine' && m.id === hira.id) === (l === hira.lessons.at(-1)), `${l.id}: hito de ${hira.title} mal puesto`);
    k = r.progress;
  }
}

{
  let k: Progress = { ...initialProgress(), onboarded: true };
  for (const l of KANJI_LESSONS) {
    const r = applySession(k, { kind: 'learn', lessonId: l.id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() });
    check(r.summary.kana, `${l.id}: debe contar como lección de lectura`);
    const line = KANJI_LINE_OF[l.id];
    check(kanjiUnlocked(l.id, k.completed), `${l.id}: debería estar abierta al llegar a ella`);
    check(r.summary.milestones.some((m) => m.kind === 'kanjiLine' && m.id === line.id) === (l === line.lessons.at(-1)), `${l.id}: hito de ${line.title} mal puesto`);
    k = r.progress;
  }
  check(k.achievements['kanji'] && k.achievements['kanji-n4'], 'los sellos de kanji no se desbloquean');
  check(!kanjiUnlocked(KANJI_LINES[1].lessons[0].id, {}), 'la línea del N4 no debe abrirse sin terminar la del N5');
  for (const c of CURIOSITIES) k = applySession(k, { kind: 'curiosity', lessonId: c.id, graded: 8, mistakes: 0, phrases: {}, finishedAt: new Date() }).progress;
  check(k.achievements['curioso'] && k.achievements['japonologo'], 'los sellos de curiosidades no se desbloquean');
  check(!LESSONS.some((l) => k.completed[l.id]), 'kanji y curiosidades no deben completar lecciones de la ruta');
}

console.log('• Mensajes de ánimo');
check(personalize('¡Bien hecho{n}!', 'Ana') === '¡Bien hecho, Ana!' && personalize('¡Bien hecho{n}!', '') === '¡Bien hecho!', 'el vocativo no se rellena bien');
check(cleanName('  Ana   María ') === 'Ana María' && cleanName('x'.repeat(50)).length === 20, 'el nombre no se limpia bien');
{
  const rng = seeded(7);
  for (const ev of ['learn', 'kana', 'conversation', 'practice', 'story', 'curiosity', 'exam'] as CheerEvent[])
    for (const acc of [1, 0.9, 0.5])
      for (let i = 0; i < 20; i++)
        for (const name of ['Ana', '']) {
          const c = sessionCheer(ev, acc, name, rng);
          check(c.es && !c.es.includes('{') && !c.es.includes(' ,') && !c.es.includes(',,'), `mensaje mal formado (${ev}): ${c.es}`);
          check(!name || c.es.includes(name), `el mensaje (${ev}) no usa el nombre: ${c.es}`);
        }
  for (const d of [1, 2, 7, 14, 30, 100, 101])
    for (const name of ['Ana', '']) {
      const t = streakCheer(d, name);
      check(!t.includes('{') && (!name || t.includes(name)), `racha ${d}: ${t}`);
    }
  for (const h of [3, 8, 15, 22]) check(greeting('Ana', new Date(2026, 0, 1, h)).es.endsWith(', Ana'), `saludo de las ${h}`);
}
check(LESSONS.every((l) => p.completed[l.id]), 'no se completaron todas las lecciones');
check(p.counters.stories === STORIES.length && p.achievements['cuentacuentos'], 'las historias no cuentan para sus sellos');
check(p.streak.current === p.streak.best && p.streak.current > 7, `racha final inesperada: ${p.streak.current}`);
for (const id of ['primeros-pasos', 'primera-charla', 'racha-7', 'educado', 'charlatan', 'japon', 'xp-100'])
  check(p.achievements[id], `el logro ${id} no se desbloqueó en el recorrido`);
check(ACHIEVEMENTS.every((a) => a.progress(p)[1] > 0), 'algún logro no tiene objetivo');

// ---------- 4b. Repaso espaciado y vocabulario ----------
console.log('• Repaso espaciado');
{
  const D = '2026-03-01';
  const at = (n: number) => addDays(D, n);
  const fresh = reschedule(undefined, false, D);
  check(fresh.box === 0 && fresh.due === at(1), 'una frase nueva se repasa al día siguiente');
  const up = reschedule(fresh, false, at(1));
  check(up.box === 1 && up.due === at(1 + INTERVALS[1]), 'acertar cuando toca sube de caja');
  const early = reschedule(up, false, at(1));
  check(early.box === 1 && early.due === up.due, 'acertar antes de tiempo no adelanta la frase');
  const down = reschedule({ box: 4, due: at(5), last: at(1) }, true, at(5));
  check(down.box === 0 && down.due === at(6), 'fallar devuelve la frase a la primera caja');
  check(reschedule({ box: MAX_BOX, due: D, last: D }, false, D).box === MAX_BOX, 'la caja no pasa de la última');
  check(isDue(fresh, at(1)) && !isDue(fresh, D) && isDue(fresh, at(9)), 'isDue: toca desde su día en adelante');

  // Una frase acertada siempre a tiempo se espacia cada vez más.
  let sch = reschedule(undefined, false, D);
  const gaps: number[] = [];
  for (let i = 0; i < INTERVALS.length + 1; i++) {
    const next = reschedule(sch, false, sch.due);
    gaps.push(diffDays(sch.due, next.due));
    sch = next;
  }
  check(gaps.every((g, i) => i === 0 || g >= gaps[i - 1]), `los intervalos deben crecer (${gaps.join(', ')})`);

  // Sesiones reales: aprender una lección programa sus frases para mañana.
  const learnAt = new Date(2026, 2, 1, 12);
  const lesson = LESSONS.find((l) => l.kind === 'learn' && (l.phrases?.length ?? 0) >= 3)!;
  const ids = lesson.phrases!;
  let pr: Progress = { ...initialProgress(), onboarded: true };
  pr = applySession(pr, {
    kind: 'learn',
    lessonId: lesson.id,
    graded: 10,
    mistakes: 1,
    phrases: Object.fromEntries(ids.map((id, i) => [id, { seen: 2, wrong: i === 0 ? 1 : 0 }])),
    finishedAt: learnAt,
  }).progress;
  check(ids.every((id) => pr.stats[id].due === at(1)), 'tras la lección, sus frases tocan mañana');
  check(duePhrases(pr, D).length === 0, 'el mismo día no hay nada que repasar');
  check(duePhrases(pr, at(1)).length === ids.length, 'al día siguiente tocan todas');
  check(nextReview(pr, D)?.day === at(1) && nextReview(pr, D)?.count === ids.length, 'nextReview: mañana, todas');
  // Repaso al día siguiente acertándolas todas: dejan de tocar y vuelven más tarde.
  pr = applySession(pr, {
    kind: 'practice',
    graded: ids.length,
    mistakes: 0,
    phrases: Object.fromEntries(ids.map((id) => [id, { seen: 1, wrong: 0 }])),
    finishedAt: new Date(2026, 2, 2, 12),
  }).progress;
  check(duePhrases(pr, at(1)).length === 0, 'tras repasarlas, ya no tocan hoy');
  check(ids.every((id) => pr.stats[id].box === 1 && pr.stats[id].due === at(1 + INTERVALS[1])), 'tras acertarlas suben a la caja 1');

  // El repaso empieza por las que tocan, las más atrasadas primero.
  const all = LESSONS.filter((l) => l.kind === 'learn').slice(0, 8);
  const completed = Object.fromEntries(all.map((l) => [l.id, { times: 1, best: 1, firstAt: '', lastAt: '' }]));
  const learnedIds = all.flatMap((l) => l.phrases ?? []);
  const stats: Progress['stats'] = {};
  learnedIds.forEach((id, i) => (stats[id] = { seen: 3, wrong: 0, box: 2, last: D, due: i < 12 ? addDays(D, -i) : at(5) }));
  const practice = buildPractice(completed, stats, { audio: false, speak: false, write: false, rng: seeded(7) }, D);
  const practiced = new Set(practice.flatMap((ex) => ('phraseId' in ex && ex.phraseId ? [ex.phraseId] : [])));
  const mostOverdue = learnedIds.slice(2, 12); // las 10 más atrasadas (i = 11…2)
  check(mostOverdue.every((id) => practiced.has(id)), 'el repaso debe incluir las frases más atrasadas');
  check(duePhrases({ completed, stats }, D)[0] === learnedIds[11], 'duePhrases: la más atrasada primero');

  // Progreso de una versión anterior: se le pone calendario a lo ya aprendido.
  const old = migrate({ version: 1, xp: 50, completed: { [lesson.id]: { times: 1, best: 1, firstAt: '2026-02-01T10:00:00.000Z', lastAt: '2026-02-01T10:00:00.000Z' } }, stats: { [ids[0]]: { seen: 4, wrong: 2 } } });
  check(ids.every((id) => old.stats[id]?.due === '2026-02-02' && old.stats[id].box === 0), 'migrate debe programar las frases ya aprendidas');
  check(old.stats[ids[0]].seen === 4 && old.stats[ids[0]].wrong === 2, 'migrate conserva vistas y fallos');
  check(JSON.stringify(migrate(old).stats) === JSON.stringify(old.stats), 'migrate dos veces no cambia nada');
}

console.log('• Repaso de todo lo aprendido');
{
  const rec = { times: 1, best: 1, firstAt: '2026-03-01T10:00:00.000Z', lastAt: '2026-03-01T10:00:00.000Z' };
  const everything = Object.fromEntries([...LESSONS, ...KANA_LESSONS, ...KANJI_LESSONS, ...CURIOSITIES].map((l) => [l.id, rec]));
  const ids = reviewIds(everything);
  check(ids.some((id) => id.startsWith('kana:')) && ids.some((id) => id.startsWith('kanji:')) && ids.some((id) => /^c\d+-\d+$/.test(id)), 'el repaso debe incluir kana, kanji y curiosidades');
  check(new Set(ids).size === ids.length, 'el repaso no debe repetir ids');
  // Cada cosa que puede repasarse tiene un ejercicio que se puede resolver.
  for (const [i, id] of ids.entries()) {
    const stats = { [id]: { seen: 2, wrong: 1, box: 0, last: '2026-03-01', due: '2026-03-02' } };
    const exs = buildPractice(everything, stats, { audio: i % 2 === 0, speak: false, write: false, rng: seeded(i + 1) }, '2026-03-02');
    check(exs.some((ex) => 'phraseId' in ex && ex.phraseId === id), `repaso: ${id} toca hoy y no sale en el repaso`);
    exs.forEach((ex, n) => checkExercise(ex, `repaso ${id}#${n}`));
  }

  // Solo con kana hecho (sin ninguna lección de la ruta) ya se puede repasar.
  const onlyKana = { [KANA_LESSONS[0].id]: rec };
  const kanaPractice = buildPractice(onlyKana, {}, { audio: false, rng: seeded(3) }, '2026-03-02');
  check(kanaPractice.length >= 3 && kanaPractice.every((ex) => ex.type === 'kana'), 'con solo kana, el repaso debe ser de kana');

  // Un kana y un kanji fallados en su lección tocan al día siguiente.
  let pr: Progress = { ...initialProgress(), onboarded: true };
  for (const [lesson, id] of [[KANA_LESSONS[0], 'kana:あ'], [KANJI_LESSONS[0], 'kanji:一']] as const) {
    pr = applySession(pr, { kind: 'learn', lessonId: lesson.id, graded: 8, mistakes: 1, phrases: { [id]: { seen: 2, wrong: 1 } }, finishedAt: new Date(2026, 2, 1, 12) }).progress;
    check(duePhrases(pr, '2026-03-02').includes(id), `${id} fallado debe tocar en el repaso de mañana`);
  }

  // Sesión sin terminar: lo fallado llega al repaso, pero no da puntos ni completa nada.
  const before = pr;
  const stopped = applyStats(before, { 'u1-konnichiwa': { seen: 1, wrong: 1 } }, new Date(2026, 2, 1, 12));
  check(stopped.xp === before.xp && JSON.stringify(stopped.completed) === JSON.stringify(before.completed) && stopped.streak === before.streak, 'una sesión sin terminar no debe dar puntos ni racha');
  check(stopped.stats['u1-konnichiwa']?.due === '2026-03-02' && stopped.stats['u1-konnichiwa'].wrong === 1, 'una sesión sin terminar debe programar lo fallado para mañana');
  check(applyStats(before, {}) === before, 'sin nada practicado, no cambia nada');
}

console.log('• Aviso de copia');
{
  const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);
  const started = { completed: { 'u1-l1': { times: 1, best: 1, firstAt: at(2026, 3, 1).toISOString(), lastAt: '' } } };
  check(backupDue({ completed: {}, lastBackupAt: null }, at(2026, 6, 1)) === null, 'sin progreso no se avisa');
  check(backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS - 1)) === null, 'antes de 10 días no se avisa');
  const never = backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS));
  check(never?.never === true && never.days === BACKUP_EVERY_DAYS, 'sin copia, a los 10 días de empezar se avisa');
  check(backupDue({ ...started, lastBackupAt: at(2026, 5, 28).toISOString() }, at(2026, 6, 1)) === null, 'con una copia reciente no se avisa');
  const old = backupDue({ ...started, lastBackupAt: at(2026, 5, 20).toISOString() }, at(2026, 6, 1));
  check(old?.never === false && old.days === 12, 'con una copia de hace 12 días se avisa');
  check(lastBackupLabel({ lastBackupAt: null }) === 'nunca' && lastBackupLabel({ lastBackupAt: at(2026, 5, 29).toISOString() }, at(2026, 6, 1)) === 'hace 3 días', 'etiqueta de la última copia');
}

console.log('• Recordatorio de racha');
{
  const at = (day: string, h: number, m = 0) => {
    const [y, mo, d] = day.split('-').map(Number);
    return new Date(y, mo - 1, d, h, m);
  };
  const T = '2026-05-10';
  const streak = (over: Partial<StreakState>): StreakState => ({ ...emptyStreak(), current: 5, best: 5, lastDay: addDays(T, -1), ...over });
  check(streakAtRisk(emptyStreak(), at(T, 10)) === null, 'sin racha no hay aviso');
  check(streakAtRisk(streak({ lastDay: T }), at(T, 10)) === null, 'si ya se practicó hoy no hay aviso');
  check(streakAtRisk(streak({ lastDay: addDays(T, -3) }), at(T, 10)) === null, 'si la racha ya se perdió no hay aviso');
  const morning = streakAtRisk(streak({}), at(T, 10))!;
  check(morning?.streak === 5 && morning.freezes === 0 && morning.hoursLeft === 14, `por la mañana: 5 días, 14 h (${JSON.stringify(morning)})`);
  const mt = reminderText(morning);
  check(mt.title.includes('5 días') && mt.body.includes('la perderás') && !mt.body.includes('Queda'), `texto de la mañana: ${mt.body}`);
  check(reminderText(streakAtRisk(streak({}), at(T, 21, 30))!).body.startsWith('Quedan 3 horas'), 'por la noche avisa de las horas que quedan');
  check(reminderText(streakAtRisk(streak({}), at(T, 23, 30))!).body.startsWith('Queda 1 hora'), 'a última hora: «Queda 1 hora»');
  check(reminderText(streakAtRisk(streak({ freezes: 1 }), at(T, 10))!).body.includes('tu único omamori'), 'con un omamori lo dice');
  check(reminderText(streakAtRisk(streak({ freezes: 2 }), at(T, 10))!).body.includes('uno de tus 2 omamori'), 'con varios omamori los cuenta');
  check(reminderText(streakAtRisk(streak({ current: 1 }), at(T, 10))!).title.includes('1 día '), 'singular: «1 día»');
  check(reminderText(morning, 'Ana').title.startsWith('¡Ojo, Ana!') && reminderText(morning).title.startsWith('¡Ojo!'), 'el aviso usa el nombre si lo hay');
  // Un día saltado cubierto por un omamori: la racha sigue en juego, ya sin omamori.
  const covered = streakAtRisk(streak({ lastDay: addDays(T, -2), freezes: 1 }), at(T, 10));
  check(covered?.streak === 5 && covered.freezes === 0, 'tras gastar el omamori la racha sigue en juego');
}

console.log('• Vocabulario');
{
  const allIds = Object.keys(PHRASES).filter((id) => /^u\d+-/.test(id));
  const words = learnedWords(allIds);
  check(words.length > 50, `pocas palabras extraídas (${words.length})`);
  check(new Set(words.map((w) => w.jp)).size === words.length, 'palabras repetidas en el vocabulario');
  check(words.every((w) => w.phrases.length > 0 && !PARTICLES[w.jp]), 'cada palabra debe venir de alguna frase y no ser partícula');
  const missing = words.filter((w) => !w.es).map((w) => w.jp);
  check(!missing.length, `vocabulario: ${missing.length} palabras sin significado (p. ej. ${missing.slice(0, 5).join(', ')}): añádelas a src/data/glossary.ts`);
  const unused = Object.keys(GLOSSARY).filter((k) => !words.some((w) => w.jp === k));
  check(!unused.length, `glossary.ts: palabras que no salen en ninguna frase (${unused.slice(0, 5).join(', ')})`);
  console.log(`    ${words.length} palabras, todas con significado`);

  const find = (q: string) => allIds.filter((id) => matchesQuery(q, phraseSearchText(id)));
  const arigatou = allIds.find((id) => jpText(PHRASES[id]).startsWith('ありがとう'))!;
  check(!!arigatou, 'falta una frase con ありがとう para probar la búsqueda');
  for (const q of ['gracias', 'GRACIAS', 'arigatou', 'ariga', 'ありがとう', 'アリガトウ'])
    check(find(q).includes(arigatou), `buscar «${q}» debe encontrar ありがとう`);
  check(find('').length === allIds.length, 'sin búsqueda se ve todo');
  check(find('camion').length === find('camión').length, 'la búsqueda no distingue tildes');
  const onegai = allIds.find((id) => roText(PHRASES[id]).includes('onegaishimasu'));
  if (onegai) check(find('onegai shimasu').includes(onegai), 'buscar en romaji con espacios');
  // Escribir en letras latinas no debe buscar en kana: «casa» no es かさ.
  const kasa = allIds.filter((id) => jpText(PHRASES[id]).includes('かさ'));
  check(kasa.every((id) => !find('casa').includes(id) || /casa/i.test(PHRASES[id].es)), '«casa» no debe encontrar かさ');
  // Con kanji: si alguna palabra tiene forma en kanji, buscarla así la encuentra.
  const kw = words.find((w) => kanjiOf(w));
  if (kw) check(words.some((w) => w.jp === kw.jp && matchesQuery(kanjiOf(kw)!, wordSearchText(w))), `buscar ${kanjiOf(kw)} debe encontrar ${kw.jp}`);
}

// ---------- 5. Copias de seguridad ----------
console.log('• Copias');
const backup = (data: unknown) => new File([typeof data === 'string' ? data : JSON.stringify(data)], 'copia.json');
const accepts = (data: unknown) => importProgress(backup(data)).then(() => true, () => false);
const restored = await importProgress(backup({ ...p, settings: { ...p.settings, audioPausedUntil: Date.now() + 60_000 } }));
check(restored.xp === p.xp && Object.keys(restored.completed).length === Object.keys(p.completed).length, 'una copia válida no se importa entera');
check(restored.settings.audioPausedUntil === 0, 'la pausa de audio no debe venir de la copia');
check((await importProgress(backup({ ...p, lastBackupAt: '2026-05-01T10:00:00.000Z' }))).lastBackupAt === '2026-05-01T10:00:00.000Z', 'la fecha de la última copia debe venir en la copia');
check(await accepts({ version: 1, xp: 0 }), 'una copia mínima (versión antigua) debe aceptarse');
check((await importProgress(backup({ ...p, name: 'Ana' }))).name === 'Ana', 'el nombre debe venir en la copia');
for (const [bad, why] of [
  ['no es json', 'texto que no es JSON'],
  [[], 'un array'],
  [{ ...p, version: 2 }, 'otra versión'],
  [{ ...p, xp: -5 }, 'puntos negativos'],
  [{ ...p, name: 42 }, 'un nombre que no es texto'],
  [{ ...p, completed: { 'u1-l1': { times: 'mucho' } } }, 'una lección mal formada'],
  [{ ...p, streak: { ...p.streak, lastDay: 'ayer' } }, 'una fecha de racha inválida'],
  [{ ...p, stats: [] }, 'estadísticas que no son un objeto'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, due: 'mañana' } } }, 'una fecha de repaso inválida'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, box: -1 } } }, 'una caja de repaso negativa'],
  [{ ...p, lastBackupAt: 'ayer' }, 'una fecha de copia inválida'],
] as const)
  check(!(await accepts(bad)), `se acepta una copia con ${why}`);

console.log('• Colores');
for (const { id, color } of [...UNITS, ...KANA_LINES]) {
  const ok = /^#[0-9a-f]{6}$/i.test(color);
  check(ok, `color: ${id} no es un hex de 6 cifras (${color})`);
  if (!ok) continue;
  check(contrastRatio(textOn(color), color) >= MIN_CONTRAST, `color: el texto no se lee sobre la línea ${id} (${color})`);
  for (const theme of ['light', 'dark'] as const)
    for (const bg of BACKGROUNDS[theme])
      check(contrastRatio(inkFor(color, theme), bg) >= MIN_CONTRAST, `color: el texto de la línea ${id} no se lee sobre ${bg} (tema ${theme})`);
}
// Los fondos de contrast.ts deben ser los de styles.css, o el cálculo no serviría.
{
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  const block = (sel: string) => css.slice(css.indexOf(sel), css.indexOf('}', css.indexOf(sel)));
  const value = (b: string, v: string) => new RegExp(`${v}:\\s*(#[0-9a-f]{6})`, 'i').exec(b)?.[1].toLowerCase();
  for (const [theme, sel] of [['light', ':root {'], ['dark', ":root[data-theme='dark'] {"]] as const) {
    const b = block(sel);
    check(value(b, '--paper') === BACKGROUNDS[theme][0] && value(b, '--card') === BACKGROUNDS[theme][1], `color: BACKGROUNDS.${theme} no coincide con --paper/--card de styles.css`);
  }
}

console.log(`\n${UNITS.length} unidades · ${LESSONS.length} lecciones · ${Object.keys(PHRASES).length} frases · ${STORIES.length} historias · ${Object.keys(manifest).length} audios · ${generated} ejercicios generados · ${checks} comprobaciones`);
if (errors) {
  console.error(`✗ ${errors} errores`);
  process.exit(1);
}
console.log('✓ Todo correcto');
