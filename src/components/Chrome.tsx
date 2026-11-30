import { dayKey } from '../engine/dates';
import { practicedToday, visibleStreak } from '../engine/streak';
import { levelOf, rankOf } from '../engine/xp';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { OmamoriIcon, StreakBadge } from './ui';

export function TopBar() {
  const { progress } = useStore();
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const rank = rankOf(levelOf(progress.xp));
  return (
    <header className="topbar">
      <div className="brand">
        <img src="icons/icon-192.png" alt="" />
        <span>NiponPlay</span>
      </div>
      <button type="button" className="topbar-stats" onClick={() => navigate('/perfil')} aria-label="Ver perfil">
        <StreakBadge days={streak} active={practicedToday(progress.streak, today)} />
        <span className="topbar-omamori" title="Omamori">
          <OmamoriIcon /> {progress.streak.freezes}
        </span>
        <span className="topbar-rank" lang="ja" title={`Rango ${rank.ro}`}>
          {rank.jp}
        </span>
      </button>
    </header>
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
  return (
    <nav className="bottomnav">
      {TABS.map((t) => (
        <button
          key={t.path}
          type="button"
          className={`tab ${current === t.path ? 'active' : ''}`}
          onClick={() => navigate('/' + t.path, { replace: true })}
        >
          <span className="tab-kanji" lang="ja">{t.kanji}</span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
