/**
 * Valida el contenido y la lógica sin abrir la app:
 *   - ids, traducciones únicas y referencias entre frases y lecciones
 *   - genera cada lección con muchas semillas y comprueba que cada ejercicio tiene solución única
 *   - casos de racha (protectores, días saltados)
 *   - simula un recorrido completo, día a día, comprobando XP y logros
 * Uso: npm run verify
 */
import { LESSONS, PHRASES, UNITS, phrasesBefore, resolve } from '../src/data';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { jpText, wordTokens } from '../src/data/line';
import { addDays } from '../src/engine/dates';
import { buildChallenge, buildLesson, buildPractice, CHALLENGE_LENGTH, isCorrect, PARTICLES } from '../src/engine/lessonBuilder';
import { applyChallengeWin, challengeStatus } from '../src/engine/progress';
import { MAX_FREEZES } from '../src/engine/streak';
import { SELF_GRADED } from '../src/types';
import { applySession, initialProgress, type Progress } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { registerActivity, reconcile, emptyStreak } from '../src/engine/streak';
import type { Exercise, LineRef } from '../src/types';
import { STORIES } from '../src/data/stories';
import { collectUtterances } from '../src/data/utterances';
import { existsSync, readFileSync } from 'node:fs';

let errors = 0;
let checks = 0;
function check(cond: unknown, msg: string) {
  checks++;
  if (!cond) {
    errors++;
    console.error('  ✗ ' + msg);
  }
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
      }
    }
  }
}
for (const u of UNITS) {
  check(u.lessons.at(-1)?.kind === 'conversation', `${u.id}: debería terminar con una conversación`);
  check(u.guide.length >= 2, `${u.id}: la guía está vacía`);
}

// ---------- 1b. Historias ----------
console.log('• Historias');
const storyIds = new Set<string>();
for (const st of STORIES) {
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
check(missing.length === 0, `faltan ${missing.length} audios (p. ej. «${missing[0]?.text}»): arranca VOICEVOX y ejecuta npm run audio`);

// ---------- 2. Generación de lecciones ----------
console.log('• Generación de ejercicios');
function correctValue(ex: Exercise): unknown {
  switch (ex.type) {
    case 'pickMeaning': return ex.answer;
    case 'pickJapanese': case 'listen': case 'respond': return ex.answer;
    case 'fill': return ex.line.tokens[ex.blank].jp;
    case 'build': return wordTokens(ex.line);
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
    case 'build': {
      const need = wordTokens(ex.line).map((t) => t.jp);
      const have = ex.tiles.map((t) => t.jp);
      check(need.every((t) => have.includes(t)), `${where} build: faltan fichas`);
      check(have.length > need.length, `${where} build: no hay fichas de distracción`);
      break;
    }
    case 'match':
      check(ex.pairs.length >= 3, `${where} match: pocas parejas`);
      check(new Set(ex.pairs.map((p) => p.es)).size === ex.pairs.length, `${where} match: parejas ambiguas`);
      break;
  }
}

let generated = 0;
for (const l of LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildLesson(l, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length > 0, `${l.id}: lección vacía`);
    if (l.kind === 'learn') check(exs.length >= 8 && exs.length <= 24, `${l.id}: ${exs.length} ejercicios (esperado 8–24)`);
    exs.forEach((ex, i) => checkExercise(ex, `${l.id}#${i}`));
    generated += exs.length;
  }
}
const allDone = Object.fromEntries(LESSONS.map((l) => [l.id, true]));
for (let seed = 1; seed <= 40; seed++) {
  const exs = buildPractice(allDone, {}, { audio: true, rng: seeded(seed) });
  check(exs.length >= 8, `práctica: solo ${exs.length} ejercicios`);
  exs.forEach((ex, i) => checkExercise(ex, `práctica#${i}`));
  generated += exs.length;
}
check(buildPractice({}, {}, { audio: false }).length === 0, 'la práctica sin lecciones debería estar vacía');

// Desafío del omamori: incluso con solo la primera lección hecha
for (const done of [{ 'u1-l1': true }, allDone]) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildChallenge(done, {}, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length === CHALLENGE_LENGTH, `desafío: ${exs.length} preguntas (esperadas ${CHALLENGE_LENGTH})`);
    check(exs.every((ex) => !SELF_GRADED.includes(ex.type)), 'desafío: solo preguntas corregibles');
    exs.forEach((ex, i) => checkExercise(ex, `desafío#${i}`));
    generated += exs.length;
  }
}
check(buildChallenge({}, {}, { audio: false }).length === 0, 'el desafío sin lecciones debería estar vacío');

// ---------- 3. Rachas ----------
console.log('• Rachas');
let s = emptyStreak();
s = registerActivity(s, '2026-01-01').streak;
check(s.current === 1, 'primer día: racha 1');
check(!registerActivity(s, '2026-01-01').extended, 'segunda lección del mismo día no suma');
s = registerActivity(s, '2026-01-02').streak;
check(s.current === 2, 'día siguiente: racha 2');
check(reconcile(s, '2026-01-04').lost === 2, 'saltar un día sin protector pierde la racha');
check(registerActivity(s, '2026-01-04').streak.current === 1, 'tras perderla, vuelve a 1');
for (let d = 3; d <= 7; d++) s = registerActivity(s, `2026-01-0${d}`).streak;
check(s.current === 7 && s.freezes === 1, `7 días: racha 7 y un protector (hay ${s.current}/${s.freezes})`);
const frozen = reconcile(s, '2026-01-09');
check(frozen.usedFreezes === 1 && frozen.streak.current === 7 && frozen.streak.freezes === 0, 'un día saltado gasta el protector');
check(registerActivity(s, '2026-01-09').streak.current === 8, 'el protector mantiene la racha al volver');
check(reconcile(s, '2026-01-10').lost === 7, 'dos días saltados con un protector pierden la racha');
check(registerActivity(s, '2026-03-01').streak.best === 7, 'la mejor racha se conserva');

// Omamori por desafío: tope y bloqueo diario
{
  let pr: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 0, 10, 12);
  check(challengeStatus(pr, 0, at) === 'needsLessons', 'sin frases aprendidas el desafío no está disponible');
  check(challengeStatus(pr, 5, at) === 'available', 'con frases aprendidas el desafío está disponible');
  for (let k = 0; k < 5; k++) pr = applyChallengeWin(pr, at).progress;
  check(pr.streak.freezes === MAX_FREEZES && MAX_FREEZES === 3, `el desafío no respeta el máximo de 3 (hay ${pr.streak.freezes})`);
  check(pr.counters.challenges === 3 && pr.achievements['guardian'], 'el sello del guardián no se desbloquea');
  check(challengeStatus(pr, 5, at) === 'full', 'con 3 omamori el desafío no debería estar disponible');
  const failed: Progress = { ...pr, streak: { ...pr.streak, freezes: 1 }, challengeFailedOn: '2026-01-10' };
  check(challengeStatus(failed, 5, at) === 'failedToday', 'tras fallar no se puede repetir el mismo día');
  check(challengeStatus(failed, 5, new Date(2026, 0, 11, 9)) === 'available', 'al día siguiente se puede volver a intentar');
}

// ---------- 4. Recorrido completo ----------
console.log('• Recorrido completo');
let p: Progress = { ...initialProgress(), onboarded: true };
let day = '2026-02-01';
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
  p = r.progress;
}
for (const st of STORIES)
  p = applySession(p, { kind: 'story', lessonId: st.id, graded: 3, mistakes: 0, phrases: {}, finishedAt: new Date(`${day}T19:00:00`) }).progress;
check(LESSONS.every((l) => p.completed[l.id]), 'no se completaron todas las lecciones');
check(p.counters.stories === STORIES.length && p.achievements['cuentacuentos'], 'las historias no cuentan para sus sellos');
check(p.streak.current === p.streak.best && p.streak.current > 7, `racha final inesperada: ${p.streak.current}`);
for (const id of ['primeros-pasos', 'primera-charla', 'racha-7', 'educado', 'charlatan', 'japon', 'xp-100'])
  check(p.achievements[id], `el logro ${id} no se desbloqueó en el recorrido`);
check(ACHIEVEMENTS.every((a) => a.progress(p)[1] > 0), 'algún logro no tiene objetivo');

console.log(`\n${UNITS.length} unidades · ${LESSONS.length} lecciones · ${Object.keys(PHRASES).length} frases · ${STORIES.length} historias · ${Object.keys(manifest).length} audios · ${generated} ejercicios generados · ${checks} comprobaciones`);
if (errors) {
  console.error(`✗ ${errors} errores`);
  process.exit(1);
}
console.log('✓ Todo correcto');
