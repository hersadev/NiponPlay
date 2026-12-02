import { useEffect, useRef, useState } from 'react';
import { KanaLines } from '../components/KanaLines';
import { reminderShown, StreakReminder } from '../components/StreakReminder';
import { BackupReminder } from '../components/BackupReminder';
import { Deferred, deferred } from '../components/Deferred';
import { StoryCover } from '../components/StoryCover';
import { StreakWeek } from '../components/StreakWeek';
import { Sheet, StreakBadge } from '../components/ui';
import { learnedPhrases } from '../data';
import { reviewIds } from '../engine/reviewItems';
import { STORIES } from '../data/stories';
import { challengeStatus, duePhrases, examLine } from '../engine/progress';
import { MAX_FREEZES, practicedToday, visibleStreak } from '../engine/streak';
import { OmamoriSlots } from '../components/OmamoriSlots';
import { challengeNote } from '../components/omamoriText';
import { LESSON_UNIT, LESSONS, lineLetter, UNITS } from '../data';
import { cleanName, greeting, NAME_MAX } from '../engine/cheer';
import { dayKey } from '../engine/dates';
import type { Lesson } from '../types';
import { iosInstallHint, useInstallPrompt } from '../services/install';
import { readLocal, writeLocal } from '../services/storage';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitTextStyle, unitVars } from '../engine/contrast';

/** Lo del día (con sus textos de todo el año) se descarga aparte. */
const DailyCard = deferred(() => import('../components/DailyCard'), (m) => m.DailyCard);

/** Cada lección es una estación numerada de su línea. */
export const stationCode = (unitIdx: number, lessonIdx: number) => `${lineLetter(unitIdx)}${String(lessonIdx + 1).padStart(2, '0')}`;

function lessonSubtitle(l: Lesson) {
  if (l.kind === 'conversation') return `Conversación con ${l.conversation!.partner.name}`;
  const n = l.phrases?.length ?? 0;
  return `${n} frases nuevas`;
}

export function Home() {
  const { progress, notice, dismissNotice } = useStore();
  const [open, setOpen] = useState<{ lesson: Lesson; code: string } | null>(null);
  const currentRef = useRef<HTMLDivElement>(null);
  const install = useInstallPrompt();
  const [hideInstall, setHideInstall] = useState(() => readLocal('niponplay:hide-install') === '1');

  const currentIdx = LESSONS.findIndex((l) => !progress.completed[l.id]);
  const current = currentIdx >= 0 ? LESSONS[currentIdx] : null;
  const currentUnitIdx = current ? UNITS.indexOf(LESSON_UNIT[current.id]) : -1;
  const currentCode = current ? stationCode(currentUnitIdx, LESSON_UNIT[current.id].lessons.indexOf(current)) : '';
  const todayXp = progress.dayXp[dayKey()] ?? 0;
  const goalPct = Math.min(1, todayXp / progress.dailyGoal);
  const due = reviewIds(progress.completed).length >= 3 ? duePhrases(progress).length : 0;
  const exam = examLine(progress.completed);
  const examIdx = exam ? UNITS.indexOf(exam) : -1;
  // Al llegar a una línea nueva se ofrece el examen también arriba, junto a la próxima estación.
  const examAtStart = exam && !exam.lessons.some((l) => progress.completed[l.id]);

  // Al entrar se centra la estación actual, una sola vez. Se espera a que aparezca lo del día
  // (llega aparte y empujaría la ruta hacia abajo), pero no más de un momento.
  const scrolled = useRef(false);
  const scrollToCurrent = () => {
    if (scrolled.current) return;
    scrolled.current = true;
    // Con el aviso de racha a la vista, la página se queda arriba para que se vea.
    if (Object.keys(progress.completed).length > 0 && !reminderShown(progress.streak)) currentRef.current?.scrollIntoView({ block: 'center' });
  };
  useEffect(() => {
    const t = setTimeout(scrollToCurrent, 500);
    return () => clearTimeout(t);
    // Solo al entrar.
  }, []);

  return (
    <div className={`home ${progress.basicsSeen ? '' : 'has-float'}`}>
      <aside className="home-side">
      <Greeting />
      {!progress.askedName && <NamePrompt />}
      {!progress.basicsSeen && <BasicsPrompt />}

      {notice && (
        <button type="button" className="notice" onClick={dismissNotice}>
          <span>{notice.emoji}</span>
          <p>{notice.text}</p>
          <span className="icon-btn" aria-hidden="true">✕</span>
        </button>
      )}

      <StreakReminder />
      <BackupReminder />

      <section className="today">
        <div className="today-head">
          <span className="today-kanji" lang="ja">今日</span>
          <div className="grow">
            <div className="today-title">Objetivo de hoy</div>
            <div className="today-bar">
              <span style={{ width: `${goalPct * 100}%` }} />
            </div>
          </div>
          <span className={`today-count ${goalPct >= 1 ? 'done' : ''}`}>
            {todayXp}/{progress.dailyGoal}
          </span>
        </div>
        {current ? (
          <button type="button" className="next-stop" onClick={() => navigate(`/leccion/${current.id}`)} style={unitVars(LESSON_UNIT[current.id].color)}>
            <span className="station-code">{currentCode}</span>
            <span className="grow">
              <small>Próxima estación</small>
              <strong>{current.title}</strong>
            </span>
            <span className="next-go">Empezar →</span>
          </button>
        ) : (
          <p className="muted small">Has recorrido todas las líneas. Repasa para no oxidarte.</p>
        )}
        {exam && examAtStart && (
          <button type="button" className="next-stop exam-stop" onClick={() => navigate(`/examen/${exam.id}`)} style={unitVars(exam.color)}>
            <span className="review-kanji exam-kanji" lang="ja">試験</span>
            <span className="grow">
              <small>¿Ya sabes esto? Si apruebas, saltas la línea</small>
              <strong>Examen de la línea {lineLetter(examIdx)}</strong>
            </span>
            <span className="next-go">Saltar →</span>
          </button>
        )}
        {due > 0 && (
          <button type="button" className="next-stop review-stop" onClick={() => navigate('/practica/sesion')}>
            <span className="review-kanji" lang="ja">復習</span>
            <span className="grow">
              <small>Repaso de hoy</small>
              <strong>
                Tienes {due} {due === 1 ? 'repaso pendiente' : 'repasos pendientes'}
              </strong>
            </span>
            <span className="next-go">Repasar →</span>
          </button>
        )}
      </section>

      <Deferred loading={null} failed={null}>
        <DailyCard onShown={scrollToCurrent} />
      </Deferred>

      <button type="button" className="card basics-link kit-link" onClick={() => navigate('/kit')}>
        <span lang="ja" aria-hidden="true">旅</span>
        <span className="grow">
          <strong>Kit de viaje</strong>
          <small className="muted">Frases para enseñar el móvil en Japón: alergias, emergencias, «¿me lo escribe?». Sin conexión.</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>

      {install && !hideInstall && (
        <div className="install-banner">
          <p>Instala NiponPlay en tu móvil para abrirla como una app, incluso sin conexión.</p>
          <div className="row">
            <button type="button" className="btn btn-ink btn-sm" onClick={install}>Instalar</button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                writeLocal('niponplay:hide-install', '1');
                setHideInstall(true);
              }}
            >
              Ahora no
            </button>
          </div>
        </div>
      )}

      <IosInstallBanner />

      <SideWidgets />
      </aside>

      <div className="home-main">
      <KanaLines />
      {UNITS.map((unit, ui) => {
        const doneCount = unit.lessons.filter((l) => progress.completed[l.id]).length;
        return (
          <section key={unit.id} className="line" style={unitVars(unit.color)}>
            <header className="line-head">
              <span className="line-badge">{lineLetter(ui)}</span>
              <div className="grow">
                <div className="line-name">
                  Línea {lineLetter(ui)} · <span lang="ja">{unit.titleJp}</span>
                </div>
                <h2>{unit.title}</h2>
                <p className="muted small">{unit.description}</p>
                <p className="line-n5" title={`JLPT N5: ${unit.n5.join(' · ')}`}>
                  <span className="n5-chip">N5</span>
                  <span className="n5-points">{unit.n5.join(' · ')}</span>
                </p>
              </div>
              <button type="button" className="guide-link" onClick={() => navigate(`/guia/${unit.id}`)}>
                Guía
              </button>
            </header>
            <div className="line-progress muted small">
              {doneCount}/{unit.lessons.length} estaciones
              {unit === exam && (
                <button type="button" className="exam-link" onClick={() => navigate(`/examen/${unit.id}`)}>
                  ¿Ya la sabes? Sáltala con un examen
                </button>
              )}
            </div>

            <ol className="stations">
              {unit.lessons.map((lesson, li) => {
                const idx = LESSONS.indexOf(lesson);
                const state = progress.completed[lesson.id] ? 'done' : idx === currentIdx ? 'current' : 'locked';
                const code = stationCode(ui, li);
                const isConv = lesson.kind === 'conversation';
                return (
                  <li key={lesson.id} className={`station station-${state} ${isConv ? 'station-conv' : ''}`}>
                    <div ref={state === 'current' ? currentRef : undefined} className="station-row">
                      <span className="station-dot" aria-hidden="true">
                        {state === 'done' ? '✓' : ''}
                      </span>
                      <button
                        type="button"
                        className="station-body"
                        disabled={state === 'locked'}
                        onClick={() => (state === 'current' ? navigate(`/leccion/${lesson.id}`) : setOpen({ lesson, code }))}
                      >
                        <span className="station-code">{code}</span>
                        <span className="grow">
                          <strong>{lesson.title}</strong>
                          <small>{lessonSubtitle(lesson)}</small>
                        </span>
                        {state === 'current' && <span className="station-go">Empezar</span>}
                        {state === 'done' && (
                          <span className="station-best">{progress.completed[lesson.id].skipped ? 'Saltada' : `${Math.round(progress.completed[lesson.id].best * 100)}%`}</span>
                        )}
                        {state === 'locked' && <span className="station-lock" aria-label="Bloqueada">—</span>}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
      </div>

      {open && (
        <Sheet onClose={() => setOpen(null)}>
          <div className="sheet-kicker" style={unitTextStyle(LESSON_UNIT[open.lesson.id].color)}>
            {open.code} · {open.lesson.kind === 'conversation' ? 'Conversación' : 'Lección'}
          </div>
          <h3>{open.lesson.title}</h3>
          {open.lesson.kind === 'conversation' && <p className="muted">{open.lesson.conversation!.scene}</p>}
          {progress.completed[open.lesson.id]?.skipped ? (
            <p className="muted small">Te la saltaste aprobando el examen de la línea. Hazla cuando quieras para repasar.</p>
          ) : (
            <p className="muted small">
              Completada {progress.completed[open.lesson.id]?.times ?? 0}{' '}
              {progress.completed[open.lesson.id]?.times === 1 ? 'vez' : 'veces'} · mejor precisión{' '}
              {Math.round((progress.completed[open.lesson.id]?.best ?? 0) * 100)}%
            </p>
          )}
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              setOpen(null);
              navigate(`/leccion/${open.lesson.id}`);
            }}
          >
            {progress.completed[open.lesson.id]?.skipped ? 'Hacer la lección' : 'Repetir lección'}
          </button>
        </Sheet>
      )}
    </div>
  );
}

/** Icono de Compartir de iOS (cuadrado con flecha hacia arriba), para reconocerlo en Safari. */
function IosShareIcon() {
  return (
    <svg viewBox="0 0 20 24" width="15" height="18" aria-hidden="true" className="ios-share-icon">
      <path d="M10 2v13M5.5 6.5 10 2l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.5 10H4.5a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 4.5 22h11a1.5 1.5 0 0 0 1.5-1.5v-9a1.5 1.5 0 0 0-1.5-1.5h-2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * En iPhone y iPad no hay aviso de instalación del navegador: se explica a mano. Instalada,
 * además, Safari no borra el progreso a los 7 días sin abrirla.
 */
function IosInstallBanner() {
  const [hidden, setHidden] = useState(() => readLocal('niponplay:hide-ios-install') === '1');
  const hint = iosInstallHint();
  if (!hint || hidden) return null;
  return (
    <div className="install-banner ios-install">
      {hint === 'share' ? (
        <>
          <strong>Instala NiponPlay en tu iPhone</strong>
          <ol>
            <li>
              Toca <b>Compartir</b> <IosShareIcon /> en la barra de Safari.
            </li>
            <li>
              Elige <b>«Añadir a pantalla de inicio»</b>.
            </li>
          </ol>
          <p className="muted small">Se abrirá como una app, funcionará sin conexión y Safari no borrará tu progreso aunque pases días sin abrirla.</p>
        </>
      ) : (
        <>
          <strong>Ábrela en Safari para instalarla</strong>
          <p className="muted small">
            Estás en el navegador de otra app, que no deja instalarla y puede perder tu progreso. Toca el menú <b>···</b> y elige <b>«Abrir en Safari»</b>.
          </p>
        </>
      )}
      <div className="row">
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            writeLocal('niponplay:hide-ios-install', '1');
            setHidden(true);
          }}
        >
          Entendido
        </button>
      </div>
    </div>
  );
}

/** Saludo según la hora del día, con el nombre si lo hay. */
function Greeting() {
  const { progress } = useStore();
  const g = greeting(progress.name);
  return (
    <p className="greeting">
      <b lang="ja">{g.jp}</b>
      <span>{g.es}</span>
    </p>
  );
}

/** Para quien empezó antes de que se preguntara el nombre: se le pregunta una vez. */
function NamePrompt() {
  const { update } = useStore();
  const [draft, setDraft] = useState('');
  const name = cleanName(draft);
  return (
    <form
      className="name-prompt"
      onSubmit={(e) => {
        e.preventDefault();
        if (name) update((p) => ({ ...p, name, askedName: true }));
      }}
    >
      <strong>¿Cómo te llamas?</strong>
      <p className="muted small">Lo usaremos para saludarte y animarte cuando completes lecciones, líneas e historias.</p>
      <input
        className="name-input"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        maxLength={NAME_MAX}
        placeholder="Tu nombre"
        aria-label="Tu nombre"
        autoComplete="given-name"
        autoCapitalize="words"
        enterKeyHint="done"
      />
      <div className="row">
        <button type="submit" className="btn btn-ink btn-sm" disabled={!name}>
          Guardar
        </button>
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => update((p) => ({ ...p, askedName: true }))}>
          Ahora no
        </button>
      </div>
    </form>
  );
}

/**
 * Invitación a «Primeros pasos» para quien empieza de cero. En el móvil flota sobre la barra
 * inferior y acompaña al scroll hasta que se elige una opción; después se abre desde Perfil → Ajustes.
 */
function BasicsPrompt() {
  const { update } = useStore();
  return (
    <div className="basics-prompt" role="region" aria-label="Primeros pasos">
      <span className="basics-prompt-kanji" lang="ja">初</span>
      <div className="grow">
        <strong>¿Nuevo en japonés? Empieza por aquí</strong>
        <p>Qué son el hiragana, el katakana y los kanji y cuándo se usa cada uno. Cinco minutos de lectura.</p>
        <div className="row">
          <button type="button" className="btn btn-ink btn-sm" onClick={() => navigate('/basicos')}>
            Primeros pasos
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => update((p) => ({ ...p, basicsSeen: true }))}>
            Ya lo sé
          </button>
        </div>
      </div>
    </div>
  );
}

/** Paneles extra de la columna lateral (solo en pantallas anchas). */
function SideWidgets() {
  const { progress } = useStore();
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const challenge = challengeStatus(progress, learnedPhrases(progress.completed).length);
  const nextStory = STORIES.find((s) => progress.completed[s.unlockAfter] && !progress.completed[s.id]);
  return (
    <div className="side-widgets desktop-only">
      <section className="card">
        <div className="side-title">
          <h3>Racha</h3>
          <StreakBadge days={streak} active={practicedToday(progress.streak, today)} />
        </div>
        <StreakWeek />
      </section>
      <section className="card">
        <div className="side-title">
          <h3>Omamori</h3>
          <span className="muted small">
            {progress.streak.freezes}/{MAX_FREEZES}
          </span>
        </div>
        <OmamoriSlots count={progress.streak.freezes} />
        {challenge === 'available' ? (
          <button type="button" className="btn btn-secondary btn-block btn-sm" onClick={() => navigate('/desafio')}>
            Desafío: 10 seguidas sin fallar
          </button>
        ) : (
          <p className="muted small center">{challengeNote(challenge, progress)}</p>
        )}
      </section>
      {nextStory && (
        <button type="button" className="card side-story" onClick={() => navigate(`/historia/${nextStory.id}`)}>
          <StoryCover id={nextStory.id} className="side-story-art" />
          <span className="grow">
            <small className="muted">Historia nueva</small>
            <strong>{nextStory.title}</strong>
          </span>
          <span className="next-go">Leer →</span>
        </button>
      )}
    </div>
  );
}
