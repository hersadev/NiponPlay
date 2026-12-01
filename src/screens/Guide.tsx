import { useEffect, useState } from 'react';
import { JpLine, Loading, SpeakButton } from '../components/ui';
import { loadGuide } from '../data/guides';
import type { GuideSection } from '../types';
import { UNITS } from '../data';
import { goBack, navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';

export function Guide({ unitId }: { unitId: string }) {
  const { progress } = useStore();
  const unit = UNITS.find((u) => u.id === unitId);
  // La gramática de cada línea se descarga al abrir su guía; lo demás ya está en la app.
  const [guide, setGuide] = useState<GuideSection[] | null>(null);
  useEffect(() => {
    let alive = true;
    setGuide(null);
    loadGuide(unitId).then(
      (g) => alive && setGuide(g),
      () => alive && setGuide([]),
    );
    return () => {
      alive = false;
    };
  }, [unitId]);
  if (!unit) return null;
  return (
    <div className="page guide" style={unitVars(unit.color)}>
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Guía</div>
          <h1>{unit.title}</h1>
        </div>
      </header>

      <div className="guide-cards">
      <div className="card n5-card">
        <h3>
          <span className="n5-chip">JLPT N5</span> Lo que trabaja esta línea
        </h3>
        <ul>
          {unit.n5.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      {!guide && <Loading />}
      {guide?.length === 0 && <p className="muted small center">No se ha podido cargar la guía. Comprueba la conexión.</p>}
      {guide?.map((g) => (
        <div key={g.title} className="card">
          <h3>{g.title}</h3>
          <p>{g.body}</p>
          {g.examples?.map((e) => (
            <div key={e.jp} className="example">
              <div lang="ja" className="example-jp">{e.jp}</div>
              {progress.settings.romaji && <div className="example-ro">{e.ro}</div>}
              <div className="muted small">{e.es}</div>
            </div>
          ))}
        </div>
      ))}
      </div>

      <button type="button" className="card basics-link" onClick={() => navigate('/basicos')}>
        <span lang="ja">初</span>
        <span className="grow">
          <strong>Primeros pasos</strong>
          <small className="muted">Hiragana, katakana, kanji y qué usar en cada situación</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <div className="card">
        <h3>Frases de la unidad</h3>
        <ul className="phrase-list">
          {unit.phrases.map((p) => (
            <li key={p.id}>
              <SpeakButton line={p} withSlow={false} />
              <div>
                <JpLine line={p} size="sm" />
                <div className="muted small">{p.es}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
