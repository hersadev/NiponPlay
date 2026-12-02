import { useState } from 'react';
import { JpLine, SpeakButton } from '../components/ui';
import { Deferred, deferred, NeedsContent } from '../components/Deferred';
import { LESSON_UNIT, LESSONS, PHRASES, learnedPhrases, loadContent } from '../data';
import { dayKey } from '../engine/dates';
import { PRACTICE_MAX } from '../engine/lessonBuilder';
import { duePhrases, nextReview } from '../engine/progress';
import { reviewIds } from '../engine/reviewItems';
import { dueLabel, mastery, MASTERY_LABEL } from '../engine/srs';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';

/** El vocabulario saca significados de todas las historias: se descarga al abrirlo. */
const Vocabulary = deferred(() => loadContent().then(() => import('../components/Vocabulary')), (m) => m.Vocabulary);

export function Practice() {
  const { progress } = useStore();
  const learned = learnedPhrases(progress.completed);
  // El repaso abarca todo lo aprendido: frases, kana, kanji y vocabulario de curiosidades.
  const reviewable = reviewIds(progress.completed);
  const canPractice = reviewable.length >= 3;
  const [tab, setTab] = useState<'repaso' | 'vocabulario'>('repaso');
  const today = dayKey();
  const due = duePhrases(progress, today).length;
  const next = due ? null : nextReview(progress, today);
  const levels = [1, 2, 3].map((m) => reviewable.filter((id) => mastery(progress.stats[id]) === m).length);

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
        <button type="button" className={tab === 'vocabulario' ? 'active' : ''} onClick={() => setTab('vocabulario')}>Vocabulario ({learned.length})</button>
      </div>

      {tab === 'repaso' && (
        <div className="practice-cols">
          <div className="card hero-card">
            <span className="page-kanji big" lang="ja">復習</span>
            <h2>{!canPractice ? 'Repaso inteligente' : due ? `${due} ${due === 1 ? 'repaso' : 'repasos'} para hoy` : 'Todo al día'}</h2>
            <p className="muted">
              {!canPractice
                ? 'Cuando completes lecciones, aquí repasarás cada frase, kana o kanji justo antes de que se te olvide.'
                : due
                  ? `Frases, kana, kanji y palabras vuelven cuando están a punto de olvidarse: si aciertas, tardan más en volver; si fallas, vuelven mañana.${due > PRACTICE_MAX ? ` Cada repaso trae ${PRACTICE_MAX}.` : ''}`
                  : `${next ? `Próximo repaso ${dueLabel(next.day, today)}: ${next.count} ${next.count === 1 ? 'repaso' : 'repasos'}. ` : ''}Mientras tanto, puedes hacer un repaso extra con lo que más te cuesta.`}
            </p>
            {canPractice && (
              <div className="mastery-summary">
                {levels.map((n, i) => (
                  <div key={i}>
                    <strong>{n}</strong>
                    <span className="muted small">{MASTERY_LABEL[i + 1]}</span>
                  </div>
                ))}
              </div>
            )}
            <button type="button" className="btn btn-ink btn-block" disabled={!canPractice} onClick={() => navigate('/practica/sesion')}>
              {!canPractice ? 'Completa tu primera lección' : due ? 'Empezar repaso' : 'Repaso extra'}
            </button>
          </div>

          <button type="button" className="card basics-link kit-link" onClick={() => navigate('/kit')}>
            <span lang="ja" aria-hidden="true">旅</span>
            <span className="grow">
              <strong>Kit de viaje</strong>
              <small className="muted">Frases para enseñar el móvil en Japón: alergias, emergencias, «¿me lo escribe?». Sin conexión.</small>
            </span>
            <span aria-hidden="true">→</span>
          </button>

          {hardest.length > 0 && (
            <Deferred loading={null} failed={null}>
              <NeedsContent>
                <HardestPhrases ids={hardest.map((h) => h.id)} />
              </NeedsContent>
            </Deferred>
          )}

          <div className="card">
            <h3>Repetir conversaciones</h3>
            {conversations.length === 0 && <p className="muted">Las conversaciones que completes aparecerán aquí.</p>}
            <div className="conv-list">
              {conversations.map((l) => (
                <button key={l.id} type="button" className="conv-item" onClick={() => navigate(`/leccion/${l.id}`)} style={unitVars(LESSON_UNIT[l.id].color)}>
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

      {tab === 'vocabulario' &&
        (learned.length === 0 ? <p className="muted center pad">Aún no has aprendido ninguna frase.</p> : (
          <Deferred failed={<p className="muted center pad">No se ha podido cargar el vocabulario. Comprueba la conexión.</p>}>
            <Vocabulary learned={learned} />
          </Deferred>
        ))}
    </div>
  );
}

/** Frases que más se fallan. Va aparte para que lea las frases cuando ya están cargadas. */
function HardestPhrases({ ids }: { ids: string[] }) {
  return (
    <div className="card">
      <h3>Frases que más te cuestan</h3>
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
}
