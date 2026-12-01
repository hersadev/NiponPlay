import { useState } from 'react';
import { Hanko, LoadError } from '../components/ui';
import { Deferred, NeedsContent } from '../components/Deferred';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSON_UNIT, LESSONS } from '../data';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { buildLesson } from '../engine/lessonBuilder';
import { GOALS } from '../engine/progress';
import { exerciseOptions } from '../services/exerciseOptions';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { ScriptCards } from './Basics';
import { Session } from './Session';

type Level = 'zero' | 'kana' | 'kanji';

const LEVELS: { id: Level; label: string; detail: string }[] = [
  { id: 'zero', label: 'Nada, empiezo de cero', detail: 'Verás el romaji (letras latinas) bajo cada palabra y te explicamos cómo se escribe el japonés.' },
  { id: 'kana', label: 'Leo hiragana y katakana', detail: 'Sin romaji: leerás directamente en kana.' },
  { id: 'kanji', label: 'También algo de kanji', detail: 'Con kanji y su lectura encima (furigana).' },
];

type Step = 'welcome' | 'name' | 'level' | 'scripts' | 'goal' | 'voice';

/** La primera lección de la ruta (A01), que se puede probar antes de configurar nada. */
const FIRST = LESSONS[0];

/**
 * Por dónde va la bienvenida:
 * - `start`: solo la portada, con «Probar mi primera lección» y «Ya sé algo de japonés».
 * - `trial`: haciendo A01, sin vidas. Lo primero que se ve de la app es japonés, no un formulario.
 * - `after-trial`: A01 superada; se pregunta lo justo (nombre, ritmo, voz) y se empieza de cero.
 * - `guided`: quien ya sabe algo elige su nivel antes de empezar, como siempre.
 */
type Path = 'start' | 'trial' | 'after-trial' | 'guided';

export function Onboarding() {
  const { progress, update } = useStore();
  // Si se recarga después de la prueba, no se vuelve a ofrecer: se sigue con las preguntas.
  const [path, setPath] = useState<Path>(() => (progress.completed[FIRST.id] ? 'after-trial' : 'start'));
  const [i, setI] = useState(0);
  const [goal, setGoal] = useState(progress.dailyGoal);
  const [name, setName] = useState(progress.name);
  const [level, setLevel] = useState<Level>('zero');
  const steps: Step[] =
    path === 'start'
      ? ['welcome']
      : path === 'after-trial'
        ? ['name', 'goal', 'voice']
        : // A quien empieza de cero se le enseña cómo se escribe antes de seguir.
          ['welcome', 'name', 'level', ...(level === 'zero' ? (['scripts'] as const) : []), 'goal', 'voice'];
  const step = steps[i];
  const last = i === steps.length - 1;

  const finish = () => {
    update((p) => ({
      ...p,
      name: cleanName(name),
      askedName: true,
      dailyGoal: goal,
      onboarded: true,
      // «Primeros pasos» se ofrece en la ruta solo a quien empieza de cero.
      basicsSeen: level !== 'zero',
      settings: { ...p.settings, romaji: level === 'zero', kanji: level === 'kanji', furigana: true },
    }));
    navigate('/', { replace: true });
  };
  const next = () => (last ? finish() : setI(i + 1));

  if (path === 'trial')
    return (
      <Deferred failed={<LoadError onExit={() => setPath('start')} />}>
        <NeedsContent>
          <TrialLesson
            onDone={() => {
              setPath('after-trial');
              setI(0);
            }}
            onQuit={() => setPath('start')}
          />
        </NeedsContent>
      </Deferred>
    );

  return (
    <div className="onboarding">
      <div className="onb-body" key={step}>
        {step === 'welcome' && (
          <>
            <img src="icons/icon-192.png" alt="" className="onb-logo" />
            <h1>NiponPlay</h1>
            <p className="onb-jp" lang="ja">にほんごで はなそう！</p>
            <p className="onb-lead">Aprende japonés para conversar: saludar, presentarte, pedir en un café o quedar con amigos.</p>
            <ul className="onb-points">
              <li><span lang="ja">字</span> No hace falta saber leer japonés: empiezas con romaji</li>
              <li><span lang="ja">話</span> Diálogos reales, en japonés educado y también informal</li>
              <li><span lang="ja">連</span> Lecciones de 2 minutos, rachas y un cuaderno de sellos</li>
              <li><span lang="ja">駅</span> Gratis, sin registro y también sin conexión</li>
            </ul>
          </>
        )}
        {step === 'name' && (
          <>
            {path === 'after-trial' ? (
              <>
                <Hanko text="合格" size={88} animate />
                <p className="onb-passed">Primera estación superada. Ya sabes saludar en japonés.</p>
              </>
            ) : (
              <span className="page-kanji big" lang="ja">名前</span>
            )}
            <h1>¿Cómo te llamas?</h1>
            <p className="muted">Lo usaremos para animarte por el camino. Puedes cambiarlo desde tu perfil.</p>
            <form
              className="name-form"
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <input
                className="name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={NAME_MAX}
                placeholder="Tu nombre"
                aria-label="Tu nombre"
                autoComplete="given-name"
                autoCapitalize="words"
                enterKeyHint="next"
              />
            </form>
            {cleanName(name) && (
              <p className="onb-jp" lang="ja">
                よろしく、{cleanName(name)}さん！
              </p>
            )}
          </>
        )}
        {step === 'level' && (
          <>
            <span className="page-kanji big" lang="ja">日本語</span>
            <h1>¿Cuánto japonés sabes?</h1>
            <p className="muted">Así adaptamos cómo se muestra el japonés. Puedes cambiarlo desde tu perfil.</p>
            <div className="goal-options">
              {LEVELS.map((l) => (
                <button key={l.id} type="button" className={`goal-opt level-opt ${level === l.id ? 'selected' : ''}`} onClick={() => setLevel(l.id)}>
                  <strong>{l.label}</strong>
                  <small>{l.detail}</small>
                </button>
              ))}
            </div>
            {level !== 'zero' && <p className="muted small">En la ruta puedes saltarte con un examen las líneas que ya domines.</p>}
          </>
        )}
        {step === 'scripts' && (
          <>
            <span className="page-kanji big" lang="ja">字</span>
            <h1>Así se escribe el japonés</h1>
            <p className="muted">Mezcla tres sistemas en la misma frase. No hace falta aprenderlos ya: empezarás con romaji y aprenderás a leer poco a poco.</p>
            <ScriptCards compact />
            <p className="muted small">Te lo explicamos con calma en «Primeros pasos», al principio de la ruta.</p>
          </>
        )}
        {step === 'goal' && (
          <>
            <span className="page-kanji big" lang="ja">目標</span>
            <h1>¿Qué ritmo de viaje quieres?</h1>
            <p className="muted">Puedes cambiarlo cuando quieras desde tu perfil.</p>
            <div className="goal-options">
              {GOALS.map((g) => (
                <button key={g.xp} type="button" className={`goal-opt ${goal === g.xp ? 'selected' : ''}`} onClick={() => setGoal(g.xp)}>
                  <strong>{g.label}</strong>
                  <small>{g.xp} puntos · {g.detail}</small>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 'voice' && (
          <>
            <span className="page-kanji big" lang="ja">音</span>
            <h1>Escucha el japonés</h1>
            <p className="muted">NiponPlay usa la voz japonesa de tu móvil para leer las frases. Comprueba que suena:</p>
            <p className="muted small">¿No puedes poner sonido ahora? En cada lección tienes «No puedo escuchar ahora» para saltar los audios.</p>
            <VoiceCheck />
          </>
        )}
      </div>
      <footer className="onb-foot">
        {path === 'start' ? (
          <>
            <button type="button" className="btn btn-ink btn-block" onClick={() => setPath('trial')}>
              Probar mi primera lección
            </button>
            <p className="onb-hint">2 minutos · sin registro</p>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => {
                setPath('guided');
                setI(1);
              }}
            >
              Ya sé algo de japonés
            </button>
          </>
        ) : (
          <>
            <div className="dots">
              {steps.map((s, n) => (
                <i key={s} className={n === i ? 'on' : ''} />
              ))}
            </div>
            <button type="button" className="btn btn-ink btn-block" onClick={next}>
              {step === 'name' && !cleanName(name) ? 'Prefiero no decirlo' : last ? (path === 'after-trial' ? 'Seguir el viaje' : 'Empezar el viaje') : 'Continuar'}
            </button>
          </>
        )}
      </footer>
    </div>
  );
}

/**
 * La lección A01 de verdad, antes de configurar nada: cuenta como hecha, da sus puntos y
 * termina con el billete. Sin vidas, para que nadie se quede fuera en su primer contacto.
 */
function TrialLesson({ onDone, onQuit }: { onDone: () => void; onQuit: () => void }) {
  const { progress } = useStore();
  // Se genera una vez: si cambiara el progreso a mitad, la lección no se rehace.
  const [exercises] = useState(() => buildLesson(FIRST, exerciseOptions(progress.settings)));
  return (
    <Session
      exercises={exercises}
      kind={FIRST.kind}
      lessonId={FIRST.id}
      color={LESSON_UNIT[FIRST.id].color}
      title={FIRST.title}
      // Se sale igual al terminar (desde el billete) que al abandonar a mitad.
      onExit={() => (progress.completed[FIRST.id] ? onDone() : onQuit())}
    />
  );
}
