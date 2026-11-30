import { useState } from 'react';
import { JpLine, SpeakButton } from '../components/ui';
import { LESSON_UNIT, LESSONS, PHRASES, UNITS, learnedPhrases } from '../data';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

export function Practice() {
  const { progress } = useStore();
  const learned = learnedPhrases(progress.completed);
  const canPractice = learned.length >= 3;
  const [tab, setTab] = useState<'repaso' | 'frases'>('repaso');

  const hardest = learned
    .map((id) => ({ id, s: progress.stats[id] }))
    .filter((x) => x.s && x.s.wrong > 0)
    .sort((a, b) => b.s.wrong / (b.s.seen + 1) - a.s.wrong / (a.s.seen + 1))
    .slice(0, 5);

  const conversations = LESSONS.filter((l) => l.kind === 'conversation' && progress.completed[l.id]);

  return (
    <div className="page">
      <div className="segmented">
        <button type="button" className={tab === 'repaso' ? 'active' : ''} onClick={() => setTab('repaso')}>Repaso</button>
        <button type="button" className={tab === 'frases' ? 'active' : ''} onClick={() => setTab('frases')}>Mis frases ({learned.length})</button>
      </div>

      {tab === 'repaso' && (
        <div className="practice-cols">
          <div className="card hero-card">
            <span className="page-kanji big" lang="ja">復習</span>
            <h2>Repaso inteligente</h2>
            <p className="muted">
              Una sesión corta con las frases que más te cuestan y las que hace tiempo que no ves. Cuenta para tu racha.
            </p>
            <button type="button" className="btn btn-ink btn-block" disabled={!canPractice} onClick={() => navigate('/practica/sesion')}>
              {canPractice ? 'Empezar repaso' : 'Completa tu primera lección'}
            </button>
          </div>

          {hardest.length > 0 && (
            <div className="card">
              <h3>Frases que más te cuestan</h3>
              <ul className="phrase-list">
                {hardest.map(({ id }) => (
                  <li key={id}>
                    <SpeakButton line={PHRASES[id]} withSlow={false} />
                    <div>
                      <JpLine line={PHRASES[id]} size="sm" />
                      <div className="muted small">{PHRASES[id].es}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card">
            <h3>Repetir conversaciones</h3>
            {conversations.length === 0 && <p className="muted">Las conversaciones que completes aparecerán aquí.</p>}
            <div className="conv-list">
              {conversations.map((l) => (
                <button key={l.id} type="button" className="conv-item" onClick={() => navigate(`/leccion/${l.id}`)} style={{ ['--unit' as string]: LESSON_UNIT[l.id].color }}>
                  <span className="conv-avatar">{l.conversation!.partner.avatar}</span>
                  <span>
                    <strong>{l.title}</strong>
                    <small>{LESSON_UNIT[l.id].title}</small>
                  </span>
                  <span className="chev">›</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'frases' &&
        (learned.length === 0 ? (
          <p className="muted center pad">Aún no has aprendido ninguna frase.</p>
        ) : (
          <div className="phrase-cards">
          {UNITS.map((u) => {
            const ids = learned.filter((id) => id.startsWith(u.id + '-'));
            if (!ids.length) return null;
            return (
              <div key={u.id} className="card">
                <h3 style={{ color: u.color }}>{u.title}</h3>
                <ul className="phrase-list">
                  {ids.map((id) => (
                    <li key={id}>
                      <SpeakButton line={PHRASES[id]} withSlow={false} />
                      <div>
                        <JpLine line={PHRASES[id]} size="sm" />
                        <div className="muted small">{PHRASES[id].es}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          </div>
        ))}
    </div>
  );
}
