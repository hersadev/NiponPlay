import { useEffect, useRef, useState } from 'react';
import { KanaLines } from '../components/KanaLines';
import { reminderShown, StreakReminder } from '../components/StreakReminder';
import { StreakWeek } from '../components/StreakWeek';
import { Sheet, StreakBadge } from '../components/ui';
import { learnedPhrases } from '../data';
import { STORIES } from '../data/stories';
import { challengeStatus, duePhrases } from '../engine/progress';
import { MAX_FREEZES, practicedToday, visibleStreak } from '../engine/streak';
import { OmamoriSlots } from './Challenge';
import { challengeNote } from '../components/omamoriText';
import { LESSON_UNIT, LESSONS, UNITS } from '../data';
import { dayKey } from '../engine/dates';
import type { Lesson } from '../types';
import { useInstallPrompt } from '../services/install';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

/** Cada unidad es una línea de metro con su letra, y cada lección una estación numerada. */
const LINE_LETTERS = 'ABCDEFGHIJKLMNOP';
export const stationCode = (unitIdx: number, lessonIdx: number) => `${LINE_LETTERS[unitIdx]}${String(lessonIdx + 1).padStart(2, '0')}`;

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
  const [hideInstall, setHideInstall] = useState(() => localStorage.getItem('niponplay:hide-install') === '1');

  const currentIdx = LESSONS.findIndex((l) => !progress.completed[l.id]);
  const current = currentIdx >= 0 ? LESSONS[currentIdx] : null;
  const currentUnitIdx = current ? UNITS.indexOf(LESSON_UNIT[current.id]) : -1;
  const currentCode = current ? stationCode(currentUnitIdx, LESSON_UNIT[current.id].lessons.indexOf(current)) : '';
  const todayXp = progress.dayXp[dayKey()] ?? 0;
  const goalPct = Math.min(1, todayXp / progress.dailyGoal);
  const due = learnedPhrases(progress.completed).length >= 3 ? duePhrases(progress).length : 0;

  useEffect(() => {
    // Con el aviso de racha a la vista, la página se queda arriba para que se vea.
    if (Object.keys(progress.completed).length > 0 && !reminderShown(progress.streak)) currentRef.current?.scrollIntoView({ block: 'center' });
    // Solo al entrar.
  }, []);

  return (
    <div className="home">
      <aside className="home-side">
      {notice && (
        <button type="button" className="notice" onClick={dismissNotice}>
          <span>{notice.emoji}</span>
          <p>{notice.text}</p>
          <span className="icon-btn" aria-hidden="true">✕</span>
        </button>
      )}

      <StreakReminder />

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
          <button type="button" className="next-stop" onClick={() => navigate(`/leccion/${current.id}`)} style={{ ['--unit' as string]: LESSON_UNIT[current.id].color }}>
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
        {due > 0 && (
          <button type="button" className="next-stop review-stop" onClick={() => navigate('/practica/sesion')}>
            <span className="review-kanji" lang="ja">復習</span>
            <span className="grow">
              <small>Repaso de hoy</small>
              <strong>
                Tienes {due} {due === 1 ? 'frase' : 'frases'} para repasar
              </strong>
            </span>
            <span className="next-go">Repasar →</span>
          </button>
        )}
      </section>

      {install && !hideInstall && (
        <div className="install-banner">
          <p>Instala NiponPlay en tu móvil para abrirla como una app, incluso sin conexión.</p>
          <div className="row">
            <button type="button" className="btn btn-ink btn-sm" onClick={install}>Instalar</button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                localStorage.setItem('niponplay:hide-install', '1');
                setHideInstall(true);
              }}
            >
              Ahora no
            </button>
          </div>
        </div>
      )}

      <SideWidgets />
      </aside>

      <div className="home-main">
      <KanaLines />
      {UNITS.map((unit, ui) => {
        const doneCount = unit.lessons.filter((l) => progress.completed[l.id]).length;
        return (
          <section key={unit.id} className="line" style={{ ['--unit' as string]: unit.color }}>
            <header className="line-head">
              <span className="line-badge">{LINE_LETTERS[ui]}</span>
              <div className="grow">
                <div className="line-name">
                  Línea {LINE_LETTERS[ui]} · <span lang="ja">{unit.titleJp}</span>
                </div>
                <h2>{unit.title}</h2>
                <p className="muted small">{unit.description}</p>
              </div>
              <button type="button" className="guide-link" onClick={() => navigate(`/guia/${unit.id}`)}>
                Guía
              </button>
            </header>
            <div className="line-progress muted small">
              {doneCount}/{unit.lessons.length} estaciones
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
                        {state === 'done' && <span className="station-best">{Math.round(progress.completed[lesson.id].best * 100)}%</span>}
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
          <div className="sheet-kicker" style={{ color: LESSON_UNIT[open.lesson.id].color }}>
            {open.code} · {open.lesson.kind === 'conversation' ? 'Conversación' : 'Lección'}
          </div>
          <h3>{open.lesson.title}</h3>
          {open.lesson.kind === 'conversation' && <p className="muted">{open.lesson.conversation!.scene}</p>}
          <p className="muted small">
            Completada {progress.completed[open.lesson.id]?.times ?? 0}{' '}
            {progress.completed[open.lesson.id]?.times === 1 ? 'vez' : 'veces'} · mejor precisión{' '}
            {Math.round((progress.completed[open.lesson.id]?.best ?? 0) * 100)}%
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              setOpen(null);
              navigate(`/leccion/${open.lesson.id}`);
            }}
          >
            Repetir lección
          </button>
        </Sheet>
      )}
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
          <span className="side-story-cover">{nextStory.cover}</span>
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
