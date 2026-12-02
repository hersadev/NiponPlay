import { useMemo, useState } from 'react';
import { KANA_LINE_OF, kanaLessonById, kanaUnlocked } from '../data/kana';
import { KANJI_LINE_OF, kanjiLessonById, kanjiUnlocked } from '../data/kanjiLine';
import { LESSON_UNIT, lessonById, lessonIndex, LESSONS } from '../data';
import { buildKanaLesson } from '../engine/kanaBuilder';
import { buildKanjiLesson } from '../engine/kanjiBuilder';
import { buildLesson, buildPractice } from '../engine/lessonBuilder';
import { audioActive } from '../engine/progress';
import { exerciseOptions } from '../services/exerciseOptions';
import { hasSystemVoice } from '../services/speech';
import { goBack, Redirect } from '../state/router';
import { useStore } from '../state/store';
import { Session } from './Session';

/*
 * Las pantallas que generan una sesión de ejercicios: lecciones de la ruta, kana, kanji y repaso.
 * Van en un trozo aparte con Session y los generadores, que la portada no necesita: se descarga
 * al abrir la primera lección (y el service worker lo guarda).
 */

export function LessonRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const lesson = lessonById(id);
  const idx = lessonIndex(id);
  const firstPending = LESSONS.findIndex((l) => !progress.completed[l.id]);
  const unlocked = lesson && (progress.completed[id] || idx === firstPending);
  const [attempt, setAttempt] = useState(0);
  // Se genera una vez por intento: si cambiara el progreso a mitad, la lección no se rehace.
  const exercises = useMemo(() => (lesson ? buildLesson(lesson, exerciseOptions(progress.settings)) : []), [id, attempt]);

  if (!lesson || !unlocked) {
    return <Redirect to="/" />;
  }
  return (
    <Session
      key={`${id}-${attempt}`}
      exercises={exercises}
      kind={lesson.kind}
      lessonId={id}
      color={LESSON_UNIT[id].color}
      title={lesson.title}
      onExit={() => goBack('/')}
      onRestart={() => setAttempt((a) => a + 1)}
    />
  );
}

export function KanaRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const lesson = kanaLessonById(id);
  const [attempt, setAttempt] = useState(0);
  // Los audios grabados no incluyen kana sueltos: la escucha usa la voz del móvil.
  const exercises = useMemo(
    () => (lesson ? buildKanaLesson(lesson, { audio: audioActive(progress.settings) && hasSystemVoice(), stats: progress.stats }) : []),
    // Una vez por intento, como las lecciones.
    [id, attempt],
  );
  if (!lesson || !kanaUnlocked(id, progress.completed)) {
    return <Redirect to="/" />;
  }
  return (
    <Session
      key={`${id}-${attempt}`}
      exercises={exercises}
      kind="learn"
      lessonId={id}
      color={KANA_LINE_OF[id].color}
      title={`${KANA_LINE_OF[id].title} · ${lesson.title}`}
      onExit={() => goBack('/')}
      onRestart={() => setAttempt((a) => a + 1)}
    />
  );
}

export function KanjiRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const lesson = kanjiLessonById(id);
  const [attempt, setAttempt] = useState(0);
  // Una vez por intento, como las lecciones.
  const exercises = useMemo(() => (lesson ? buildKanjiLesson(lesson, { stats: progress.stats }) : []), [id, attempt]);
  if (!lesson || !kanjiUnlocked(id, progress.completed)) {
    return <Redirect to="/" />;
  }
  return (
    <Session
      key={`${id}-${attempt}`}
      exercises={exercises}
      kind="learn"
      lessonId={id}
      color={KANJI_LINE_OF[id].color}
      title={`${KANJI_LINE_OF[id].title} · ${lesson.title}`}
      onExit={() => goBack('/')}
      onRestart={() => setAttempt((a) => a + 1)}
    />
  );
}

export function PracticeRoute() {
  const { progress } = useStore();
  // Se genera una vez al entrar: el repaso no cambia aunque cambie el progreso.
  const exercises = useMemo(() => buildPractice(progress.completed, progress.stats, exerciseOptions(progress.settings)), []);
  if (!exercises.length) {
    return <Redirect to="/practica" />;
  }
  return <Session exercises={exercises} kind="practice" onExit={() => goBack('/practica')} />;
}
