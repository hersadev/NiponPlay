import { ProgressBar } from '../components/ui';
import { ACHIEVEMENTS } from '../data/achievements';
import { useStore } from '../state/store';

export function Achievements() {
  const { progress } = useStore();
  const unlocked = ACHIEVEMENTS.filter((a) => progress.achievements[a.id]).length;
  return (
    <div className="page">
      <div className="card hero-card">
        <div className="big-emoji">🏆</div>
        <h2>
          {unlocked} de {ACHIEVEMENTS.length} logros
        </h2>
        <ProgressBar value={unlocked / ACHIEVEMENTS.length} color="var(--gold)" />
      </div>
      <div className="achievement-list">
        {ACHIEVEMENTS.map((a) => {
          const at = progress.achievements[a.id];
          const [cur, target] = a.progress(progress);
          return (
            <div key={a.id} className={`achievement ${at ? 'unlocked' : 'locked'}`}>
              <span className="achievement-emoji">{a.emoji}</span>
              <div className="achievement-info">
                <strong>{a.title}</strong>
                <p>{a.description}</p>
                {at ? (
                  <small className="muted">Conseguido el {new Date(at).toLocaleDateString('es-ES')}</small>
                ) : (
                  target > 1 && (
                    <div className="achievement-progress">
                      <ProgressBar value={cur / target} color="var(--gold)" />
                      <small>
                        {cur}/{target}
                      </small>
                    </div>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
