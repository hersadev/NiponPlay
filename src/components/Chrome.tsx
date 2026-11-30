import { dayKey } from '../engine/dates';
import { practicedToday, visibleStreak } from '../engine/streak';
import { levelOf } from '../engine/xp';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { Ring } from './ui';

export function TopBar() {
  const { progress } = useStore();
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const active = practicedToday(progress.streak, today);
  const todayXp = progress.dayXp[today] ?? 0;
  return (
    <header className="topbar">
      <button type="button" className="chip" onClick={() => navigate('/perfil')} aria-label="Nivel">
        <span className="chip-level">Nv {levelOf(progress.xp)}</span>
      </button>
      <button type="button" className={`chip ${active ? 'chip-fire' : 'chip-off'}`} onClick={() => navigate('/perfil')} aria-label={`Racha de ${streak} días`}>
        <span className={active ? '' : 'grey'}>🔥</span> {streak}
      </button>
      <button type="button" className="chip" onClick={() => navigate('/perfil')} aria-label="Protectores de racha">
        🛡️ {progress.streak.freezes}
      </button>
      <button type="button" className="chip" onClick={() => navigate('/perfil')} aria-label="Objetivo diario">
        <Ring value={todayXp / progress.dailyGoal} size={26} stroke={4} />
        <span>
          {todayXp}/{progress.dailyGoal}
        </span>
      </button>
    </header>
  );
}

const TABS = [
  { path: '', label: 'Aprender', icon: '🏯' },
  { path: 'practica', label: 'Practicar', icon: '🔁' },
  { path: 'logros', label: 'Logros', icon: '🏆' },
  { path: 'perfil', label: 'Perfil', icon: '👤' },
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
          <span className="tab-icon">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
