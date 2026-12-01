import { useMemo, useState } from 'react';
import { lineLetter, UNITS } from '../data';
import { personalize } from '../engine/cheer';
import { unitVars } from '../engine/contrast';
import { buildLineExam, EXAM_ALLOWED_MISTAKES, EXAM_LENGTH } from '../engine/lessonBuilder';
import { exerciseOptions } from '../services/exerciseOptions';
import { useStore } from '../state/store';
import { Session } from './Session';

/**
 * Examen para saltar una línea: quien ya sabe lo que enseña no tiene que hacer sus
 * estaciones una a una. Si aprueba, quedan hechas y sus frases entran en el repaso.
 */
export function LineExam({ unitId, onExit }: { unitId: string; onExit: () => void }) {
  const { progress } = useStore();
  const idx = UNITS.findIndex((u) => u.id === unitId);
  const unit = UNITS[idx];
  const letter = lineLetter(idx);
  const [phase, setPhase] = useState<'intro' | 'exam' | { failed: number }>('intro');
  const [attempt, setAttempt] = useState(0);
  // Uno nuevo en cada intento: repetir no sirve para aprenderse las preguntas.
  const exercises = useMemo(() => buildLineExam(unit, exerciseOptions(progress.settings)), [unitId, attempt]);
  const pending = unit.lessons.filter((l) => !progress.completed[l.id]);

  if (phase === 'exam')
    return (
      <Session
        key={attempt}
        exercises={exercises}
        kind="exam"
        color={unit.color}
        title={`Examen de la línea ${letter} · ${unit.title}`}
        onExit={onExit}
        exam={{ allowed: EXAM_ALLOWED_MISTAKES, lessons: pending.map((l) => l.id), onFail: (failed) => setPhase({ failed }) }}
      />
    );

  return (
    <div className="complete" style={unitVars(unit.color)}>
      <div className="complete-body">
        <div className="milestone">
          <span className="milestone-badge" aria-hidden="true">{letter}</span>
          {phase === 'intro' ? (
            <>
              <small className="milestone-kicker" lang="ja">
                {unit.titleJp} · 試験
              </small>
              <h1>¿Ya sabes esto? Salta la línea</h1>
              <p className="muted">
                {EXAM_LENGTH} preguntas sobre las frases de «{unit.title}». Si no fallas más de {EXAM_ALLOWED_MISTAKES}, apruebas y te saltas{' '}
                {pending.length === 1 ? 'la estación que te queda' : `las ${pending.length} estaciones que te quedan`}.
              </p>
              <p className="note-line">Las frases de la línea entrarán en tu repaso, y podrás hacer sus lecciones cuando quieras.</p>
            </>
          ) : (
            <>
              <small className="milestone-kicker" lang="ja">
                不合格
              </small>
              <h1>{personalize('Esta vez no{n}', progress.name)}</h1>
              <p className="muted">
                Has fallado {phase.failed} preguntas y para saltar la línea se permiten {EXAM_ALLOWED_MISTAKES}. Lo que has fallado ya está en tu repaso.
              </p>
              <p className="note-line">Haz las estaciones de la línea {letter} o vuelve a intentarlo: cada examen tiene preguntas distintas.</p>
            </>
          )}
        </div>
      </div>
      <footer className="complete-foot">
        <button
          type="button"
          className="btn btn-ink btn-block"
          onClick={() => {
            if (phase !== 'intro') setAttempt((a) => a + 1);
            setPhase('exam');
          }}
        >
          {phase === 'intro' ? 'Empezar el examen' : 'Intentarlo otra vez'}
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={onExit}>
          {phase === 'intro' ? 'Mejor hago las lecciones' : 'Volver a la ruta'}
        </button>
      </footer>
    </div>
  );
}
