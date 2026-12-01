import { useState } from 'react';
import { learnedPhrases } from '../data';
import { dayKey } from '../engine/dates';
import { CHALLENGE_LENGTH } from '../engine/lessonBuilder';
import { CHALLENGE_COOLDOWN_DAYS, challengeStatus, duePhrases } from '../engine/progress';
import { challengeNote } from './omamoriText';
import { FREEZE_EVERY, MAX_FREEZES, practicedToday, visibleStreak } from '../engine/streak';
import { levelOf, rankOf } from '../engine/xp';
import { OmamoriSlots } from '../screens/Challenge';
import { navigate, navigateTab } from '../state/router';
import { useStore } from '../state/store';
import { OmamoriIcon, Sheet, StreakBadge } from './ui';

export function TopBar() {
  const { progress } = useStore();
  const [omamori, setOmamori] = useState(false);
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const rank = rankOf(levelOf(progress.xp));
  return (
    <header className="topbar">
      <div className="brand">
        <img src="icons/icon-192.png" alt="" />
        <span>NiponPlay</span>
      </div>
      <div className="topbar-stats">
        <button type="button" className="topbar-item" onClick={() => navigateTab('/perfil')} aria-label={`Racha de ${streak} días`}>
          <StreakBadge days={streak} active={practicedToday(progress.streak, today)} />
        </button>
        <button
          type="button"
          className="topbar-item topbar-omamori"
          onClick={() => setOmamori(true)}
          title={`Tienes ${progress.streak.freezes} de ${MAX_FREEZES} omamori. Si un día no practicas, se gasta uno y tu racha sigue viva.`}
          aria-label={`Omamori: tienes ${progress.streak.freezes} de ${MAX_FREEZES} protectores de racha`}
        >
          <OmamoriIcon /> {progress.streak.freezes}
        </button>
        <button type="button" className="topbar-item topbar-rank" lang="ja" onClick={() => navigateTab('/perfil')} title={`Rango ${rank.ro}`}>
          {rank.jp}
        </button>
      </div>
      {omamori && <OmamoriSheet onClose={() => setOmamori(false)} />}
    </header>
  );
}

/** Qué es un omamori, cuántos tienes y el desafío para conseguir otro. */
function OmamoriSheet({ onClose }: { onClose: () => void }) {
  const { progress } = useStore();
  const status = challengeStatus(progress, learnedPhrases(progress.completed).length);
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" lang="ja" style={{ color: 'var(--ai)' }}>
        お守り · omamori
      </div>
      <h3>Protectores de racha</h3>
      <OmamoriSlots count={progress.streak.freezes} />
      <p className="center">
        Tienes{' '}
        <b>
          {progress.streak.freezes} de {MAX_FREEZES}
        </b>
        : es el número que ves junto al omamori arriba.
      </p>
      <p className="muted">
        Si un día no practicas, se gasta un omamori solo y tu racha sigue viva. Puedes tener hasta {MAX_FREEZES}. Tras completar las líneas A y B, ganas uno
        cada {FREEZE_EVERY} días seguidos, y cuando no te queda ninguno puedes conseguirlo con el desafío (como mucho uno cada {CHALLENGE_COOLDOWN_DAYS} días).
      </p>
      {status === 'available' && (
        <>
          <p className="small">
            <b>Desafío:</b> acierta {CHALLENGE_LENGTH} preguntas seguidas sin fallar y gana un omamori. Tienes un intento al día: si fallas o lo abandonas a medias, tendrás que esperar a mañana.
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              onClose();
              navigate('/desafio');
            }}
          >
            Empezar el desafío
          </button>
        </>
      )}
      {status !== 'available' && <p className="note-line">{challengeNote(status, progress)}</p>}
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}

const TABS = [
  { path: '', label: 'Ruta', kanji: '道' },
  { path: 'historias', label: 'Historias', kanji: '話' },
  { path: 'practica', label: 'Repaso', kanji: '練' },
  { path: 'logros', label: 'Sellos', kanji: '印' },
  { path: 'perfil', label: 'Perfil', kanji: '私' },
];

export function BottomNav({ current }: { current: string }) {
  const { progress } = useStore();
  const due = learnedPhrases(progress.completed).length >= 3 ? duePhrases(progress).length : 0;
  return (
    <nav className="bottomnav">
      <div className="nav-brand desktop-only">
        <img src="icons/icon-192.png" alt="" />
        <span>NiponPlay</span>
      </div>
      {TABS.map((t) => (
        <button
          key={t.path}
          type="button"
          className={`tab ${current === t.path ? 'active' : ''}`}
          onClick={() => navigateTab('/' + t.path)}
        >
          <span className="tab-kanji" lang="ja">{t.kanji}</span>
          <span className="tab-label">{t.label}</span>
          {t.path === 'practica' && due > 0 && (
            <span className="tab-badge" aria-label={`${due} para repasar`}>
              {due > 99 ? '99+' : due}
            </span>
          )}
        </button>
      ))}
    </nav>
  );
}
