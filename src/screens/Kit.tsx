import { useEffect, useMemo, useState } from 'react';
import { groupPunct, JpLine, SpeakerIcon } from '../components/ui';
import { resolve } from '../data';
import { kanjiSurface } from '../data/kanji';
import { KIT, KIT_CARDS, kitCard, type KitCard } from '../data/kit';
import { cachedClips, downloadClips } from '../services/audioCache';
import { clipUrlsFor, loadClips, speakLine, stop } from '../services/speech';
import { goBack } from '../state/router';
import { useStore } from '../state/store';
import type { Line } from '../types';

const PINNED = 'fijadas';

/** Cómo lo escribiría un japonés: con kanji, sin espacios ni lecturas. */
export function naturalText(line: Line): string {
  return line.tokens.map((t) => (t.punct ? t.jp : (kanjiSurface(t) ?? t.jp))).join('');
}

/** El texto natural por palabras, para que al partir la línea no se corte ninguna. */
function NaturalWords({ line }: { line: Line }) {
  return (
    <>
      {groupPunct(line.tokens).map(({ t, i, tail }) => (
        <span key={i} className="kit-word">
          {(t.punct ? t.jp : (kanjiSurface(t) ?? t.jp)) + tail}
        </span>
      ))}
    </>
  );
}

/**
 * Kit de viaje: frases por situación para enseñarle el móvil a alguien en Japón. Funciona sin
 * conexión (la app y su texto están en caché; los audios del kit se pueden guardar aparte).
 */
export function Kit() {
  const { progress, update } = useStore();
  const pinned = progress.kitPinned.filter((id) => kitCard(id));
  const [section, setSection] = useState(() => (pinned.length ? PINNED : KIT[0].id));
  const [open, setOpen] = useState<{ cards: KitCard[]; index: number } | null>(null);

  useEffect(() => {
    void loadClips().catch(() => {});
  }, []);

  const cards = section === PINNED ? pinned.map((id) => kitCard(id)!) : (KIT.find((s) => s.id === section)?.cards ?? []);
  const togglePin = (id: string) =>
    update((p) => ({ ...p, kitPinned: p.kitPinned.includes(id) ? p.kitPinned.filter((x) => x !== id) : [...p.kitPinned, id] }));

  return (
    <div className="page guide kit">
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Kit de viaje</div>
          <h1>Frases para enseñar</h1>
        </div>
      </header>

      <p className="muted">Toca una frase para verla en grande y enséñale el móvil a quien te atienda. Funciona sin conexión.</p>

      <div className="chips kit-chips" role="tablist" aria-label="Situaciones">
        {pinned.length > 0 && (
          <button type="button" role="tab" aria-selected={section === PINNED} className={`chip ${section === PINNED ? 'active' : ''}`} onClick={() => setSection(PINNED)}>
            <span aria-hidden="true">★</span> Mis frases
          </button>
        )}
        {KIT.map((s) => (
          <button key={s.id} type="button" role="tab" aria-selected={section === s.id} className={`chip ${section === s.id ? 'active' : ''}`} onClick={() => setSection(s.id)}>
            <span aria-hidden="true">{s.emoji}</span> {s.title}
          </button>
        ))}
      </div>

      {section === PINNED && <p className="muted small">Tus frases fijadas, en el orden en que las fijaste. Para quitar una, toca su estrella.</p>}

      <ul className="kit-list">
        {cards.map((c, i) => {
          const line = resolve(c.line);
          const on = progress.kitPinned.includes(c.id);
          return (
            <li key={c.id} className="kit-item">
              <button type="button" className="kit-item-main" onClick={() => setOpen({ cards, index: i })}>
                <strong>{line.es}</strong>
                <span className="kit-item-jp" lang="ja">
                  {naturalText(line)}
                </span>
              </button>
              <button
                type="button"
                className={`kit-pin ${on ? 'on' : ''}`}
                aria-pressed={on}
                aria-label={on ? 'Quitar de mis frases' : 'Fijar en mis frases'}
                title={on ? 'Quitar de mis frases' : 'Fijar en mis frases'}
                onClick={() => togglePin(c.id)}
              >
                {on ? '★' : '☆'}
              </button>
            </li>
          );
        })}
      </ul>

      <OfflineAudio />

      {open && (
        <ShowCard
          cards={open.cards}
          index={open.index}
          onIndex={(index) => setOpen({ ...open, index })}
          pinned={progress.kitPinned}
          onPin={togglePin}
          onClose={() => {
            stop();
            setOpen(null);
          }}
        />
      )}
    </div>
  );
}

/** Una frase a pantalla completa, en letra grande, para enseñarla. */
function ShowCard({
  cards,
  index,
  onIndex,
  pinned,
  onPin,
  onClose,
}: {
  cards: KitCard[];
  index: number;
  onIndex: (i: number) => void;
  pinned: string[];
  onPin: (id: string) => void;
  onClose: () => void;
}) {
  const card = cards[index];
  const line = resolve(card.line);
  const [flipped, setFlipped] = useState(false);
  const on = pinned.includes(card.id);
  const play = (slow: boolean) => void speakLine(line, { force: true, recorded: true, slow });

  useWakeLock();

  // Escape cierra; las flechas pasan de frase.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && index < cards.length - 1) onIndex(index + 1);
      if (e.key === 'ArrowLeft' && index > 0) onIndex(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, cards.length]);

  return (
    <div className="kit-show" role="dialog" aria-modal="true" aria-label={line.es}>
      <div className="kit-show-bar">
        <button type="button" className="icon-btn" aria-label="Cerrar" onClick={onClose}>
          ✕
        </button>
        <span className="muted small">
          {index + 1} / {cards.length}
        </span>
        <span className="kit-show-tools">
          <button type="button" className={`kit-pin ${on ? 'on' : ''}`} aria-pressed={on} aria-label={on ? 'Quitar de mis frases' : 'Fijar en mis frases'} onClick={() => onPin(card.id)}>
            {on ? '★' : '☆'}
          </button>
          <button type="button" className="btn btn-secondary btn-sm" aria-pressed={flipped} onClick={() => setFlipped(!flipped)}>
            ↻ Girar
          </button>
        </span>
      </div>

      <div className={`kit-show-jp ${flipped ? 'flipped' : ''}`} lang="ja">
        <p>
          <NaturalWords line={line} />
        </p>
      </div>

      <div className="kit-show-me">
        <JpLine line={line} size="sm" romaji />
        <p className="kit-show-es">{line.es}</p>
        {card.note && <p className="muted small">{card.note}</p>}
        <div className="kit-show-audio">
          <button type="button" className="btn btn-ink" onClick={() => play(false)}>
            <SpeakerIcon /> Escuchar
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => play(true)}>
            🐢 Despacio
          </button>
        </div>
        <div className="kit-show-nav">
          <button type="button" className="btn btn-ghost btn-sm" disabled={index === 0} onClick={() => onIndex(index - 1)}>
            ← Anterior
          </button>
          <button type="button" className="btn btn-ghost btn-sm" disabled={index === cards.length - 1} onClick={() => onIndex(index + 1)}>
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
}

/** Mantiene la pantalla encendida mientras se enseña una frase (si el navegador lo permite). */
function useWakeLock() {
  useEffect(() => {
    const wl = (navigator as Navigator & { wakeLock?: { request(type: 'screen'): Promise<{ release(): Promise<void> }> } }).wakeLock;
    if (!wl) return;
    let lock: { release(): Promise<void> } | null = null;
    let active = true;
    const acquire = () => {
      if (document.visibilityState !== 'visible') return;
      wl.request('screen').then(
        (l) => {
          if (active) lock = l;
          else void l.release();
        },
        () => {},
      );
    };
    acquire();
    // El navegador la suelta al cambiar de app: se pide otra vez al volver.
    document.addEventListener('visibilitychange', acquire);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', acquire);
      void lock?.release().catch(() => {});
    };
  }, []);
}

/** Guardar los audios del kit para oírlos sin conexión. */
function OfflineAudio() {
  const lines = useMemo(() => KIT_CARDS.map((c) => resolve(c.line)), []);
  const [urls, setUrls] = useState<string[] | null>(null);
  const [state, setState] = useState<{ saved: number; total: number } | null | 'loading'>('loading');
  const [busy, setBusy] = useState<{ done: number; total: number } | null>(null);
  const [failed, setFailed] = useState(0);

  const refresh = (list: string[]) => cachedClips(list).then(setState, () => setState(null));
  useEffect(() => {
    clipUrlsFor(lines).then(
      (list) => {
        setUrls(list);
        void refresh(list);
      },
      () => setState(null),
    );
  }, []);

  if (state === 'loading' || !urls) return null;
  const complete = state && state.saved >= state.total;

  return (
    <section className="card kit-offline">
      <h3>Sin conexión</h3>
      <p className="muted small">
        El texto del kit ya está en el móvil. Las voces grabadas se guardan aparte: si no las guardas, sin conexión se usa la voz japonesa del propio móvil, si tiene.
      </p>
      {state === null ? (
        <p className="muted small">Este navegador no puede guardar los audios. Instala la app desde una dirección https para usarlos sin conexión.</p>
      ) : complete ? (
        <p className="kit-offline-ok">✓ Los {state.total} audios del kit están guardados.</p>
      ) : (
        <>
          <p className="small">
            Audios guardados: {state.saved} de {state.total}.
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            disabled={!!busy}
            onClick={async () => {
              setFailed(0);
              setBusy({ done: 0, total: 0 });
              const r = await downloadClips((done, total) => setBusy({ done, total }), urls);
              setBusy(null);
              setFailed(r.failed);
              await refresh(urls);
            }}
          >
            {busy ? `Guardando… ${busy.done}/${busy.total}` : 'Guardar los audios del kit'}
          </button>
          {failed > 0 && <p className="muted small">No se han podido guardar {failed}. Comprueba la conexión y vuelve a intentarlo.</p>}
        </>
      )}
    </section>
  );
}
