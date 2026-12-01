import { useMemo, useState } from 'react';
import { PHRASES, UNITS } from '../data';
import { dayKey } from '../engine/dates';
import type { PhraseStat } from '../engine/progress';
import { dueLabel, isDue, mastery, MASTERY_LABEL } from '../engine/srs';
import { learnedWords, matchesQuery, phraseSearchText, wordLine, wordSearchText } from '../engine/vocab';
import { useStore } from '../state/store';
import { JpLine, SpeakButton } from './ui';
import { unitTextStyle } from '../engine/contrast';

type Kind = 'frases' | 'palabras';
type Filter = 'todas' | 'repasar' | 'falladas';

/** Proporción de fallos, con un pequeño suavizado para que una sola vista no pese demasiado. */
const failRate = (s: PhraseStat | undefined) => (s ? s.wrong / (s.seen + 1) : 0);

/** Frases y palabras aprendidas, con buscador, audio y las más falladas. */
export function Vocabulary({ learned }: { learned: string[] }) {
  const { progress } = useStore();
  const today = dayKey();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<Kind>('frases');
  const [filter, setFilter] = useState<Filter>('todas');
  // Solo cuando cambian las frases aprendidas (la lista llega nueva en cada pintado).
  const words = useMemo(() => learnedWords(learned), [learned.join()]);
  const stats = progress.stats;

  const dueCount = learned.filter((id) => isDue(stats[id], today)).length;
  const failedCount = learned.filter((id) => (stats[id]?.wrong ?? 0) > 0).length;

  let phrases = learned.filter((id) => matchesQuery(query, phraseSearchText(id)));
  if (filter === 'repasar') phrases = phrases.filter((id) => isDue(stats[id], today));
  if (filter === 'falladas') phrases = phrases.filter((id) => (stats[id]?.wrong ?? 0) > 0).sort((a, b) => failRate(stats[b]) - failRate(stats[a]));
  const shownWords = words.filter((w) => matchesQuery(query, wordSearchText(w)));

  const phraseItem = (id: string) => {
    const s = stats[id];
    const m = mastery(s);
    return (
      <li key={id}>
        <SpeakButton line={PHRASES[id]} withSlow={false} />
        <div className="grow">
          <JpLine line={PHRASES[id]} size="sm" />
          <div className="muted small">{PHRASES[id].es}</div>
          <div className="vocab-meta">
            <span className={`mastery mastery-${m}`} title={MASTERY_LABEL[m]}>
              {[1, 2, 3].map((i) => (
                <i key={i} className={i <= m ? 'on' : ''} />
              ))}
            </span>
            {MASTERY_LABEL[m]}
            {s?.wrong ? ` · ${s.wrong} ${s.wrong === 1 ? 'fallo' : 'fallos'} de ${s.seen}` : ''}
            {s?.due && <> · repaso {dueLabel(s.due, today)}</>}
          </div>
        </div>
      </li>
    );
  };

  const empty = (text: string) => <p className="muted center pad">{text}</p>;
  const noMatch = query.trim() ? `Nada coincide con «${query.trim()}».` : null;

  return (
    <div className="vocab">
      <input
        type="search"
        className="vocab-search"
        placeholder="Buscar en español, romaji o japonés"
        aria-label="Buscar en el vocabulario"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        lang="es"
      />
      <div className="chips" role="tablist" aria-label="Qué ver">
        <button type="button" className={`chip ${kind === 'frases' ? 'active' : ''}`} onClick={() => setKind('frases')}>
          Frases <b>{learned.length}</b>
        </button>
        <button type="button" className={`chip ${kind === 'palabras' ? 'active' : ''}`} onClick={() => setKind('palabras')}>
          Palabras <b>{words.length}</b>
        </button>
      </div>

      {kind === 'frases' && (
        <>
          <div className="chips chips-sub" aria-label="Filtrar frases">
            <button type="button" className={`chip ${filter === 'todas' ? 'active' : ''}`} onClick={() => setFilter('todas')}>
              Todas
            </button>
            <button type="button" className={`chip ${filter === 'repasar' ? 'active' : ''}`} onClick={() => setFilter('repasar')}>
              Para repasar <b>{dueCount}</b>
            </button>
            <button type="button" className={`chip ${filter === 'falladas' ? 'active' : ''}`} onClick={() => setFilter('falladas')}>
              Más falladas <b>{failedCount}</b>
            </button>
          </div>

          {phrases.length === 0 &&
            empty(noMatch ?? (filter === 'repasar' ? 'No te toca repasar ninguna frase hoy.' : 'Aún no has fallado ninguna frase. ¡Bien!'))}

          {filter === 'todas' && phrases.length > 0 && (
            <div className="phrase-cards">
              {UNITS.map((u) => {
                const ids = phrases.filter((id) => id.startsWith(u.id + '-'));
                if (!ids.length) return null;
                return (
                  <div key={u.id} className="card">
                    <h3 style={unitTextStyle(u.color)}>{u.title}</h3>
                    <ul className="phrase-list">{ids.map(phraseItem)}</ul>
                  </div>
                );
              })}
            </div>
          )}
          {filter !== 'todas' && phrases.length > 0 && (
            <div className="card">
              <ul className="phrase-list">{phrases.map(phraseItem)}</ul>
            </div>
          )}
        </>
      )}

      {kind === 'palabras' &&
        (shownWords.length === 0 ? (
          empty(noMatch ?? 'Aún no hay palabras.')
        ) : (
          <div className="card">
            <ul className="phrase-list">
              {shownWords.map((w) => (
                <li key={w.jp}>
                  <SpeakButton line={wordLine(w)} withSlow={false} />
                  <div className="grow">
                    <JpLine line={wordLine(w)} size="sm" />
                    {w.es && <div className="muted small">{w.es}</div>}
                    {!(w.phrases.length === 1 && PHRASES[w.phrases[0]].tokens.filter((t) => !t.punct).length === 1) && (
                    <details className="word-uses">
                      <summary>
                        En {w.phrases.length} {w.phrases.length === 1 ? 'frase' : 'frases'}
                      </summary>
                      <ul>
                        {w.phrases.map((id) => (
                          <li key={id}>
                            <JpLine line={PHRASES[id]} size="sm" romaji={false} />
                            <span className="muted small">{PHRASES[id].es}</span>
                          </li>
                        ))}
                      </ul>
                    </details>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
    </div>
  );
}
