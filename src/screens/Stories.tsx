import { Hanko } from '../components/ui';
import { StoryCover } from '../components/StoryCover';
import { LESSON_UNIT, lineLetter, UNITS } from '../data';
import { CURIOSITIES, CURIOSITY_COLOR } from '../data/curiosities';
import { STORIES } from '../data/stories';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';

/** Pestaña de lectura: historias y curiosidades de Japón. */
export function Stories({ view }: { view: 'historias' | 'curiosidades' }) {
  return (
    <div className="page">
      <div className="segmented">
        <button type="button" className={view === 'historias' ? 'active' : ''} onClick={() => navigate('/historias', { replace: true })}>
          Historias
        </button>
        <button type="button" className={view === 'curiosidades' ? 'active' : ''} onClick={() => navigate('/historias/curiosidades', { replace: true })}>
          Curiosidades
        </button>
      </div>
      {view === 'historias' ? <Library /> : <Curiosities />}
    </div>
  );
}

/** Curiosidades de Japón: todas abiertas desde el principio. */
function Curiosities() {
  const { progress } = useStore();
  const done = CURIOSITIES.filter((c) => progress.completed[c.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-kanji" lang="ja">豆知識</span>
        <div>
          <h1>Curiosidades</h1>
          <p className="muted small">
            Costumbres y rarezas de Japón, cada una con cuatro palabras para practicar. {done}/{CURIOSITIES.length} practicadas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(CURIOSITY_COLOR)}>
        {CURIOSITIES.map((c) => (
          <button key={c.id} type="button" className="conv-item" onClick={() => navigate(`/curiosidad/${c.id}`)}>
            <span className="conv-avatar" aria-hidden="true">{c.emoji}</span>
            <span>
              <strong>{c.title}</strong>
              <small>{c.summary}</small>
            </span>
            {progress.completed[c.id] ? <span className="curio-done" aria-label="Practicada">✓</span> : <span className="chev">›</span>}
          </button>
        ))}
      </div>
    </>
  );
}

/** Biblioteca de historias: se desbloquean al terminar cada línea de la ruta. */
function Library() {
  const { progress } = useStore();
  const read = STORIES.filter((s) => progress.completed[s.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-kanji" lang="ja">物語</span>
        <div>
          <h1>Historias</h1>
          <p className="muted small">
            Lee y escucha pequeñas historias con lo que ya sabes. Toca cualquier palabra para ver qué significa. {read}/{STORIES.length} leídas.
          </p>
        </div>
      </header>

      <div className="books">
        {STORIES.map((s) => {
          const unit = LESSON_UNIT[s.unlockAfter];
          const unlocked = !!progress.completed[s.unlockAfter];
          const done = progress.completed[s.id];
          const letter = lineLetter(UNITS.indexOf(unit));
          return (
            <button
              key={s.id}
              type="button"
              className={`book ${unlocked ? '' : 'locked'}`}
              style={unitVars(unit.color)}
              disabled={!unlocked}
              onClick={() => navigate(`/historia/${s.id}`)}
            >
              <span className="book-spine" lang="ja">{s.titleJp}</span>
              <span className="book-body">
                <StoryCover id={s.id} locked={!unlocked} className="book-art" />
                <strong>{s.title}</strong>
                <small>{unlocked ? s.summary : `Se desbloquea al terminar la línea ${letter} (${unit.title}).`}</small>
                {done && <small className="book-best">Mejor precisión {Math.round(done.best * 100)}%</small>}
              </span>
              {done && (
                <span className="book-stamp">
                  <Hanko text="読" size={44} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
