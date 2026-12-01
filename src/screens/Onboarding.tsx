import { useState } from 'react';
import { VoiceCheck } from '../components/VoiceCheck';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { GOALS } from '../engine/progress';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

export function Onboarding() {
  const { progress, update } = useStore();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(progress.dailyGoal);
  const [name, setName] = useState(progress.name);
  const LAST = 3;

  const finish = () => {
    update((p) => ({ ...p, name: cleanName(name), askedName: true, dailyGoal: goal, onboarded: true }));
    navigate('/', { replace: true });
  };
  const next = () => (step < LAST ? setStep(step + 1) : finish());

  return (
    <div className="onboarding">
      <div className="onb-body" key={step}>
        {step === 0 && (
          <>
            <img src="icons/icon-192.png" alt="" className="onb-logo" />
            <h1>NiponPlay</h1>
            <p className="onb-jp" lang="ja">にほんごで はなそう！</p>
            <p className="onb-lead">Aprende japonés para conversar: saludar, presentarte, pedir en un café o quedar con amigos.</p>
            <ul className="onb-points">
              <li><span lang="ja">話</span> Diálogos reales en cada línea de la ruta</li>
              <li><span lang="ja">連</span> Rachas diarias y un cuaderno de sellos</li>
              <li><span lang="ja">音</span> Voz japonesa del propio móvil, que puedes pausar</li>
              <li><span lang="ja">駅</span> Funciona sin conexión, como app instalada</li>
            </ul>
          </>
        )}
        {step === 1 && (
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
        {step === 2 && (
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
        {step === 3 && (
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
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={i === step ? 'on' : ''} />
          ))}
        </div>
        <button type="button" className="btn btn-ink btn-block" onClick={next}>
          {step === 1 && !cleanName(name) ? 'Prefiero no decirlo' : step < LAST ? 'Continuar' : 'Empezar el viaje'}
        </button>
      </footer>
    </div>
  );
}
