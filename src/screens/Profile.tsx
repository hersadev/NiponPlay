import { useRef, useState } from 'react';
import { StreakWeek } from '../components/StreakWeek';
import { ProgressBar, Sheet } from '../components/ui';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSONS, learnedPhrases } from '../data';
import { dayKey } from '../engine/dates';
import { GOALS, initialProgress, type Settings } from '../engine/progress';
import { MAX_FREEZES, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress } from '../engine/xp';
import { isStandalone, useInstallPrompt } from '../services/install';
import { exportProgress, importProgress } from '../services/storage';
import { useStore } from '../state/store';

export function Profile() {
  const { progress, update } = useStore();
  const install = useInstallPrompt();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const level = levelOf(progress.xp);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const done = Object.keys(progress.completed).length;
  const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  return (
    <div className="page">
      <div className="card profile-head">
        <div className="avatar-big">🧑‍🎓</div>
        <div className="grow">
          <h2>Nivel {level}</h2>
          <ProgressBar value={inLevel / levelSize} color="var(--gold)" />
          <small className="muted">
            {inLevel}/{levelSize} XP para el nivel {level + 1}
          </small>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat"><span>🔥</span><strong>{visibleStreak(progress.streak, dayKey())}</strong><small>Racha actual</small></div>
        <div className="stat"><span>🏅</span><strong>{progress.streak.best}</strong><small>Mejor racha</small></div>
        <div className="stat"><span>⚡</span><strong>{progress.xp}</strong><small>XP total</small></div>
        <div className="stat"><span>📚</span><strong>{done}/{LESSONS.length}</strong><small>Lecciones</small></div>
        <div className="stat"><span>💬</span><strong>{learnedPhrases(progress.completed).length}</strong><small>Frases</small></div>
        <div className="stat"><span>🛡️</span><strong>{progress.streak.freezes}/{MAX_FREEZES}</strong><small>Protectores</small></div>
      </div>

      <div className="card">
        <h3>Esta semana</h3>
        <StreakWeek />
        <p className="muted small">Cada 7 días de racha ganas un protector 🛡️: si un día no practicas, se gasta solo y tu racha sigue viva.</p>
      </div>

      <div className="card">
        <h3>Objetivo diario</h3>
        <div className="goal-options">
          {GOALS.map((g) => (
            <button key={g.xp} type="button" className={`goal-opt ${progress.dailyGoal === g.xp ? 'selected' : ''}`} onClick={() => update((p) => ({ ...p, dailyGoal: g.xp }))}>
              <strong>{g.label}</strong>
              <small>{g.xp} XP · {g.detail}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Ajustes</h3>
        <Toggle label="Mostrar romaji" detail="La lectura en letras latinas bajo el japonés" checked={progress.settings.romaji} onChange={(v) => setSetting('romaji', v)} />
        <Toggle label="Voz japonesa" detail="Leer en voz alta frases y ejercicios de escucha" checked={progress.settings.voice} onChange={(v) => setSetting('voice', v)} />
        {progress.settings.voice && (
          <label className="setting">
            <span>
              <strong>Velocidad de la voz</strong>
              <small>{progress.settings.rate < 0.75 ? 'Lenta' : progress.settings.rate > 0.95 ? 'Natural' : 'Pausada'}</small>
            </span>
            <input type="range" min={0.6} max={1.1} step={0.05} value={progress.settings.rate} onChange={(e) => setSetting('rate', Number(e.target.value))} />
          </label>
        )}
        <Toggle label="Efectos de sonido" checked={progress.settings.sfx} onChange={(v) => setSetting('sfx', v)} />
        <Toggle label="Vibrar al fallar" checked={progress.settings.vibrate} onChange={(v) => setSetting('vibrate', v)} />
        {progress.settings.voice && <VoiceCheck />}
      </div>

      <div className="card">
        <h3>App y datos</h3>
        {install ? (
          <button type="button" className="btn btn-primary btn-block" onClick={install}>📲 Instalar en este dispositivo</button>
        ) : (
          <p className="muted small">{isStandalone() ? '✓ NiponPlay está instalada en este dispositivo.' : 'Para instalarla, abre el menú ⋮ de Chrome y elige «Instalar aplicación» o «Añadir a pantalla de inicio».'}</p>
        )}
        <p className="muted small">Tu progreso se guarda solo en este dispositivo. Haz una copia si vas a cambiar de móvil.</p>
        <div className="row">
          <button type="button" className="btn btn-secondary grow" onClick={() => exportProgress(progress)}>⬇️ Exportar</button>
          <button type="button" className="btn btn-secondary grow" onClick={() => fileRef.current?.click()}>⬆️ Importar</button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            try {
              const p = await importProgress(f);
              update(() => p);
              setMessage('✓ Progreso importado.');
            } catch (err) {
              setMessage((err as Error).message);
            }
          }}
        />
        {message && <p className="small">{message}</p>}
        <button type="button" className="btn btn-ghost btn-block danger-text" onClick={() => setConfirmReset(true)}>Borrar todo el progreso</button>
      </div>

      <p className="muted small center">NiponPlay · v{__APP_VERSION__}</p>

      {confirmReset && (
        <Sheet onClose={() => setConfirmReset(false)}>
          <div className="sheet-emoji">⚠️</div>
          <h3>¿Borrar todo el progreso?</h3>
          <p className="muted">Perderás XP, rachas y logros. No se puede deshacer.</p>
          <button type="button" className="btn btn-primary btn-block" onClick={() => setConfirmReset(false)}>Cancelar</button>
          <button
            type="button"
            className="btn btn-ghost btn-block danger-text"
            onClick={() => {
              update((p) => ({ ...initialProgress(), onboarded: true, settings: p.settings, dailyGoal: p.dailyGoal }));
              setConfirmReset(false);
            }}
          >
            Sí, borrar
          </button>
        </Sheet>
      )}
    </div>
  );
}

function Toggle({ label, detail, checked, onChange }: { label: string; detail?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="setting">
      <span>
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <input type="checkbox" className="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
