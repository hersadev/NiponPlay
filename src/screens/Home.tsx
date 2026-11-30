import { useEffect, useRef, useState } from 'react';
import { Sheet } from '../components/ui';
import { LESSONS, UNITS } from '../data';
import type { Lesson, Unit } from '../types';
import { useInstallPrompt } from '../services/install';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

/** Desplazamiento horizontal de cada nodo para dibujar un camino en zigzag. */
const OFFSETS = [0, 44, 70, 44, 0, -44, -70, -44];

export function Home() {
  const { progress, notice, dismissNotice } = useStore();
  const [open, setOpen] = useState<{ lesson: Lesson; unit: Unit; state: 'done' | 'current' | 'locked' } | null>(null);
  const currentRef = useRef<HTMLButtonElement>(null);
  const install = useInstallPrompt();
  const [hideInstall, setHideInstall] = useState(() => localStorage.getItem('niponplay:hide-install') === '1');

  const currentIdx = LESSONS.findIndex((l) => !progress.completed[l.id]);
  const allDone = currentIdx === -1;

  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'center' });
  }, []);

  let globalIdx = -1;
  return (
    <div className="home">
      {notice && (
        <div className="notice" onClick={dismissNotice}>
          <span>{notice.emoji}</span>
          <p>{notice.text}</p>
          <button type="button" className="icon-btn" aria-label="Cerrar">✕</button>
        </div>
      )}
      {install && !hideInstall && (
        <div className="install-banner">
          <span>📲</span>
          <p>Instala NiponPlay en tu móvil para usarla como una app, incluso sin conexión.</p>
          <button type="button" className="btn btn-primary btn-sm" onClick={install}>Instalar</button>
          <button
            type="button"
            className="icon-btn"
            aria-label="Ocultar"
            onClick={() => {
              localStorage.setItem('niponplay:hide-install', '1');
              setHideInstall(true);
            }}
          >
            ✕
          </button>
        </div>
      )}

      {UNITS.map((unit, ui) => {
        const unitDone = unit.lessons.every((l) => progress.completed[l.id]);
        return (
          <section key={unit.id} className="unit" style={{ ['--unit' as string]: unit.color }}>
            <div className="unit-banner">
              <div>
                <div className="unit-kicker">Unidad {ui + 1} {unitDone && '· ✓'}</div>
                <h2 className="unit-title">{unit.title}</h2>
                <div className="unit-jp" lang="ja">{unit.titleJp}</div>
                <p className="unit-desc">{unit.description}</p>
              </div>
              <button type="button" className="guide-btn" onClick={() => navigate(`/guia/${unit.id}`)}>
                📖<span>Guía</span>
              </button>
            </div>

            <div className="path">
              {unit.lessons.map((lesson, li) => {
                globalIdx++;
                const idx = globalIdx;
                const state = progress.completed[lesson.id] ? 'done' : idx === currentIdx ? 'current' : 'locked';
                const isConv = lesson.kind === 'conversation';
                return (
                  <div key={lesson.id} className="node-wrap" style={{ transform: `translateX(${OFFSETS[li % OFFSETS.length]}px)` }}>
                    {state === 'current' && <div className="node-bubble">{idx === 0 ? '¡EMPIEZA!' : 'SIGUIENTE'}</div>}
                    <button
                      ref={state === 'current' ? currentRef : undefined}
                      type="button"
                      className={`node node-${state} ${isConv ? 'node-conv' : ''}`}
                      onClick={() => setOpen({ lesson, unit, state })}
                      aria-label={lesson.title}
                    >
                      {state === 'locked' ? '🔒' : state === 'done' ? (isConv ? '💬' : '✓') : isConv ? '💬' : '★'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {allDone && (
        <div className="all-done">
          <div className="big-emoji">🎌</div>
          <h2>¡Has completado todo el camino!</h2>
          <p className="muted">Sigue practicando para no oxidarte. Pronto habrá unidades nuevas.</p>
        </div>
      )}

      {open && (
        <Sheet onClose={() => setOpen(null)}>
          <div className="sheet-kicker" style={{ color: open.unit.color }}>
            {open.lesson.kind === 'conversation' ? '💬 Conversación' : '★ Lección'} · {open.unit.title}
          </div>
          <h3>{open.lesson.title}</h3>
          {open.lesson.kind === 'conversation' && open.lesson.conversation && <p className="muted">{open.lesson.conversation.scene}</p>}
          {open.state === 'locked' ? (
            <p className="muted">🔒 Completa las lecciones anteriores para desbloquearla.</p>
          ) : (
            <>
              {open.state === 'done' && (
                <p className="muted">
                  Completada {progress.completed[open.lesson.id].times} {progress.completed[open.lesson.id].times === 1 ? 'vez' : 'veces'} · mejor precisión{' '}
                  {Math.round(progress.completed[open.lesson.id].best * 100)}%
                </p>
              )}
              <button
                type="button"
                className="btn btn-primary btn-block"
                style={{ ['--accent' as string]: open.unit.color }}
                onClick={() => {
                  setOpen(null);
                  navigate(`/leccion/${open.lesson.id}`);
                }}
              >
                {open.state === 'done' ? 'Repetir' : 'Empezar'}
              </button>
            </>
          )}
        </Sheet>
      )}
    </div>
  );
}
