import { useMemo, useState } from 'react';
import { Deferred, deferred, NeedsContent } from './components/Deferred';
import { loadContent } from './data';
import { LoadError } from './components/ui';
import { BottomNav, TabPane, TopBar } from './components/Chrome';
import { LESSON_UNIT, lessonById, lessonIndex, LESSONS } from './data';
import { buildLesson, buildPractice } from './engine/lessonBuilder';
import { exerciseOptions } from './services/exerciseOptions';
import { audioActive, challengeStatus } from './engine/progress';
import { buildKanaLesson } from './engine/kanaBuilder';
import { KANA_LINE_OF, kanaLessonById, kanaUnlocked } from './data/kana';
import { hasSystemVoice } from './services/speech';
import { learnedPhrases } from './data';
import { goBack, Redirect, useRoute } from './state/router';
import { useStore } from './state/store';
import { Achievements } from './screens/Achievements';
import { Home } from './screens/Home';
import { Practice } from './screens/Practice';
import { Session } from './screens/Session';
import { Stories } from './screens/Stories';
import { curiosityById } from './data/curiosities';
import { buildKanjiLesson } from './engine/kanjiBuilder';
import { KANJI_LINE_OF, kanjiLessonById, kanjiUnlocked } from './data/kanjiLine';
import { STORIES } from './data/stories';
import { examLine } from './engine/progress';

// Lo que no hace falta para la ruta y las lecciones se descarga al abrirlo. Las que generan
// ejercicios o muestran japonés esperan también al contenido que va aparte.
const withContent = <M,>(load: () => Promise<M>) => () => loadContent().then(load);
const Onboarding = deferred(() => import('./screens/Onboarding'), (m) => m.Onboarding);
const Basics = deferred(withContent(() => import('./screens/Basics')), (m) => m.Basics);
const Guide = deferred(withContent(() => import('./screens/Guide')), (m) => m.Guide);
const Profile = deferred(() => import('./screens/Profile'), (m) => m.Profile);
const StoryReader = deferred(withContent(() => import('./screens/StoryReader')), (m) => m.StoryReader);
const CuriosityReader = deferred(withContent(() => import('./screens/Curiosity')), (m) => m.CuriosityReader);
const LineExam = deferred(withContent(() => import('./screens/LineExam')), (m) => m.LineExam);
const Challenge = deferred(withContent(() => import('./screens/Challenge')), (m) => m.Challenge);
const Kit = deferred(withContent(() => import('./screens/Kit')), (m) => m.Kit);

export function App() {
  return (
    <Deferred failed={<LoadError onExit={() => goBack('/')} />}>
      <Screen />
    </Deferred>
  );
}

function Screen() {
  const { progress } = useStore();
  const [section = '', param] = useRoute();

  if (!progress.onboarded) return <Onboarding />;

  if (section === 'leccion' && param)
    return (
      <NeedsContent>
        <LessonRoute id={param} />
      </NeedsContent>
    );
  if (section === 'kana' && param)
    return (
      <NeedsContent>
        <KanaRoute id={param} />
      </NeedsContent>
    );
  if (section === 'kanji' && param)
    return (
      <NeedsContent>
        <KanjiRoute id={param} />
      </NeedsContent>
    );
  if (section === 'curiosidad' && param && curiosityById(param)) return <CuriosityReader key={param} id={param} onExit={() => goBack('/historias/curiosidades')} />;
  if (section === 'practica' && param === 'sesion')
    return (
      <NeedsContent>
        <PracticeRoute />
      </NeedsContent>
    );
  if (section === 'guia' && param) return <Guide unitId={param} />;
  if (section === 'basicos') return <Basics />;
  if (section === 'kit') return <Kit />;
  if (section === 'historia' && param) return <StoryRoute id={param} />;
  if (section === 'desafio') return <ChallengeRoute />;
  if (section === 'examen' && param) return <ExamRoute key={param} unitId={param} />;

  const tab = ['historias', 'practica', 'logros', 'perfil'].includes(section) ? section : '';
  return (
    <div className="shell">
      <TopBar />
      <TabPane current={tab}>
        {tab === '' && <Home />}
        {tab === 'historias' && <Stories view={param === 'curiosidades' ? 'curiosidades' : 'historias'} />}
        {tab === 'practica' && <Practice />}
        {tab === 'logros' && <Achievements />}
        {tab === 'perfil' && (
          <Deferred failed={<p className="muted center">No se ha podido cargar el perfil. Comprueba la conexión.</p>}>
            <Profile />
          </Deferred>
        )}
      </TabPane>
      <BottomNav current={tab} />
    </div>
  );
}

function LessonRoute({ id }: { id: string }) {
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

function KanaRoute({ id }: { id: string }) {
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

function KanjiRoute({ id }: { id: string }) {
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

function PracticeRoute() {
  const { progress } = useStore();
  // Se genera una vez al entrar: el repaso no cambia aunque cambie el progreso.
  const exercises = useMemo(() => buildPractice(progress.completed, progress.stats, exerciseOptions(progress.settings)), []);
  if (!exercises.length) {
    return <Redirect to="/practica" />;
  }
  return <Session exercises={exercises} kind="practice" onExit={() => goBack('/practica')} />;
}

function StoryRoute({ id }: { id: string }) {
  const { progress } = useStore();
  const story = STORIES.find((s) => s.id === id);
  if (!story || !progress.completed[story.unlockAfter]) {
    return <Redirect to="/historias" />;
  }
  return <StoryReader key={id} id={id} onExit={() => goBack('/historias')} />;
}

function ChallengeRoute() {
  const { progress } = useStore();
  // Solo se comprueba al entrar: al fallar cambia el estado y no hay que sacar al usuario del resultado.
  const [available] = useState(() => challengeStatus(progress, learnedPhrases(progress.completed).length) === 'available');
  if (!available) {
    return <Redirect to="/" />;
  }
  return <Challenge onExit={() => goBack('/')} />;
}

function ExamRoute({ unitId }: { unitId: string }) {
  const { progress } = useStore();
  // Solo se comprueba al entrar: al aprobar, la línea queda hecha y no hay que sacar al usuario del billete.
  const [available] = useState(() => examLine(progress.completed)?.id === unitId);
  if (!available) {
    return <Redirect to="/" />;
  }
  return <LineExam unitId={unitId} onExit={() => goBack('/')} />;
}
