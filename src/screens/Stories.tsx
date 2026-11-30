import { Hanko } from '../components/ui';
import { LESSON_UNIT, UNITS } from '../data';
import { STORIES } from '../data/stories';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

const LINE_LETTERS = 'ABCDEFGHIJKLMNOP';

/** Biblioteca de historias: se desbloquean al terminar cada línea de la ruta. */
export function Stories() {
  const { progress } = useStore();
  const read = STORIES.filter((s) => progress.completed[s.id]).length;
  return (
    <div className="page">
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
          const letter = LINE_LETTERS[UNITS.indexOf(unit)];
          return (
            <button
              key={s.id}
              type="button"
              className={`book ${unlocked ? '' : 'locked'}`}
              style={{ ['--unit' as string]: unit.color }}
              disabled={!unlocked}
              onClick={() => navigate(`/historia/${s.id}`)}
            >
              <span className="book-spine" lang="ja">{s.titleJp}</span>
              <span className="book-body">
                <span className="book-cover">{unlocked ? s.cover : '？'}</span>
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
    </div>
  );
}
