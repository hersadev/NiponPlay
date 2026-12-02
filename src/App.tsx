import { useState } from 'react';
import { Deferred, deferred } from './components/Deferred';
import { loadContent } from './data';
import { LoadError } from './components/ui';
import { BottomNav, TabPane, TopBar } from './components/Chrome';
import { challengeStatus } from './engine/progress';
import { learnedPhrases } from './data';
import { goBack, Redirect, useRoute } from './state/router';
import { useStore } from './state/store';
import { Achievements } from './screens/Achievements';
import { Home } from './screens/Home';
import { Practice } from './screens/Practice';
import { Stories } from './screens/Stories';
import { curiosityById } from './data/curiosities';
import { STORIES } from './data/stories';
import { examLine } from './engine/progress';

// Lo que no hace falta para pintar la ruta se descarga al abrirlo (las lecciones, además, en cuanto
// el móvil está libre: main.tsx). Las que generan ejercicios o muestran japonés esperan también
// al contenido que va aparte.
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
// Las sesiones de ejercicios (Session, Exercises y los generadores) tampoco hacen falta en la portada.
const lessonRoutes = withContent(() => import('./screens/LessonRoutes'));
const LessonRoute = deferred(lessonRoutes, (m) => m.LessonRoute);
const KanaRoute = deferred(lessonRoutes, (m) => m.KanaRoute);
const KanjiRoute = deferred(lessonRoutes, (m) => m.KanjiRoute);
const PracticeRoute = deferred(lessonRoutes, (m) => m.PracticeRoute);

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

  if (section === 'leccion' && param) return <LessonRoute id={param} />;
  if (section === 'kana' && param) return <KanaRoute id={param} />;
  if (section === 'kanji' && param) return <KanjiRoute id={param} />;
  if (section === 'curiosidad' && param && curiosityById(param)) return <CuriosityReader key={param} id={param} onExit={() => goBack('/historias/curiosidades')} />;
  if (section === 'practica' && param === 'sesion') return <PracticeRoute />;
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
