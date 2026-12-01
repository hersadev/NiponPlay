import { useState } from 'react';
import { VoiceCheck } from '../components/VoiceCheck';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { GOALS } from '../engine/progress';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { ScriptCards } from './Basics';

type Level = 'zero' | 'kana' | 'kanji';

const LEVELS: { id: Level; label: string; detail: string }[] = [
  { id: 'zero', label: 'Nada, empiezo de cero', detail: 'Verás el romaji (letras latinas) bajo cada palabra y te explicamos cómo se escribe el japonés.' },
  { id: 'kana', label: 'Leo hiragana y katakana', detail: 'Sin romaji: leerás directamente en kana.' },
  { id: 'kanji', label: 'También algo de kanji', detail: 'Con kanji y su lectura encima (furigana).' },
];

type Step = 'welcome' | 'name' | 'level' | 'scripts' | 'goal' | 'voice';

export function Onboarding() {
  const { progress, update } = useStore();
  const [i, setI] = useState(0);
  const [goal, setGoal] = useState(progress.dailyGoal);
  const [name, setName] = useState(progress.name);
  const [level, setLevel] = useState<Level>('zero');
  // A quien empieza de cero se le enseña cómo se escribe antes de seguir.
  const steps: Step[] = ['welcome', 'name', 'level', ...(level === 'zero' ? (['scripts'] as const) : []), 'goal', 'voice'];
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
              <li><span lang="ja">話</span> Diálogos reales en cada línea de la ruta</li>
              <li><span lang="ja">友</span> Japonés educado y también el informal, el de los amigos</li>
              <li><span lang="ja">試</span> Cada línea indica qué gramática del JLPT N5 trabaja</li>
              <li><span lang="ja">連</span> Rachas diarias y un cuaderno de sellos</li>
              <li><span lang="ja">音</span> Voz japonesa del propio móvil, que puedes pausar</li>
              <li><span lang="ja">駅</span> Funciona sin conexión, como app instalada</li>
            </ul>
          </>
        )}
        {step === 'name' && (
          <>
            <span className="page-kanji big" lang="ja">名前</span>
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
        <div className="dots">
          {steps.map((s, n) => (
            <i key={s} className={n === i ? 'on' : ''} />
          ))}
        </div>
        <button type="button" className="btn btn-ink btn-block" onClick={next}>
          {step === 'name' && !cleanName(name) ? 'Prefiero no decirlo' : last ? 'Empezar el viaje' : 'Continuar'}
        </button>
      </footer>
    </div>
  );
}
