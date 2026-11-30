import { useRef, useState } from 'react';
import { StreakWeek } from '../components/StreakWeek';
import { OmamoriIcon, ProgressBar, Sheet, StreakBadge } from '../components/ui';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSONS, learnedPhrases } from '../data';
import { dayKey } from '../engine/dates';
import { GOALS, initialProgress, type Settings } from '../engine/progress';
import { practicedToday } from '../engine/streak';
import { MAX_FREEZES, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress, rankOf } from '../engine/xp';
import { isStandalone, useInstallPrompt } from '../services/install';
import { exportProgress, importProgress } from '../services/storage';
import { allClipUrls } from '../services/speech';
import { useStore } from '../state/store';

export function Profile() {
  const { progress, update, audioOn, resumeAudio } = useStore();
  const paused = progress.settings.voice && !audioOn;
  const install = useInstallPrompt();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [download, setDownload] = useState<{ done: number; total: number } | null>(null);

  /** Descarga todos los audios: el service worker los guarda para usarlos sin conexión. */
  const downloadAudio = async () => {
    const urls = allClipUrls();
    let done = 0;
    setDownload({ done, total: urls.length });
    const queue = [...urls];
    const worker = async () => {
      for (let u = queue.shift(); u; u = queue.shift()) {
        await fetch(u).catch(() => {});
        setDownload({ done: ++done, total: urls.length });
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    localStorage.setItem('niponplay:audio-offline', '1');
  };
  const audioOffline = localStorage.getItem('niponplay:audio-offline') === '1';

  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const nextRank = rankOf(level + 1);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const done = LESSONS.filter((l) => progress.completed[l.id]).length;
  const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  return (
    <div className="page">
      <div className="profile-cols">
      <div className="profile-col">
      <div className="card profile-head">
        <span className="rank-seal" lang="ja">{rank.jp}</span>
        <div className="grow">
          <small className="muted">Rango actual · {rank.ro}</small>
          <h2>Nivel {level}</h2>
          <ProgressBar value={inLevel / levelSize} />
          <small className="muted">
            {inLevel}/{levelSize} puntos para <span lang="ja">{nextRank.jp}</span>
          </small>
        </div>
      </div>

      <dl className="stat-list">
        <div><dt>Racha actual</dt><dd><StreakBadge days={visibleStreak(progress.streak, dayKey())} active={practicedToday(progress.streak, dayKey())} /></dd></div>
        <div><dt>Mejor racha</dt><dd>{progress.streak.best} {progress.streak.best === 1 ? "día" : "días"}</dd></div>
        <div><dt>Puntos</dt><dd>{progress.xp}</dd></div>
        <div><dt>Lecciones</dt><dd>{done}/{LESSONS.length}</dd></div>
        <div><dt>Frases aprendidas</dt><dd>{learnedPhrases(progress.completed).length}</dd></div>
        <div><dt>Omamori</dt><dd><OmamoriIcon /> {progress.streak.freezes}/{MAX_FREEZES}</dd></div>
      </dl>

      <div className="card">
        <h3>Esta semana</h3>
        <StreakWeek />
        <p className="muted small">
          Un <b>omamori</b> es un amuleto japonés de la suerte: si un día no practicas, se gasta solo y la racha sigue viva (máximo 3).
          Se desbloquean al completar las líneas A y B; desde entonces ganas uno cada 18 días seguidos. Si no te queda ninguno, también
          puedes conseguirlo con el desafío de 10 preguntas seguidas (toca el omamori de arriba), como mucho uno cada 4 días.
        </p>
      </div>

      </div>
      <div className="profile-col">
      <div className="card">
        <h3>Objetivo diario</h3>
        <div className="goal-options">
          {GOALS.map((g) => (
            <button key={g.xp} type="button" className={`goal-opt ${progress.dailyGoal === g.xp ? 'selected' : ''}`} onClick={() => update((p) => ({ ...p, dailyGoal: g.xp }))}>
              <strong>{g.label}</strong>
              <small>{g.xp} puntos · {g.detail}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>Ajustes</h3>
        <Toggle label="Mostrar romaji" detail="La lectura en letras latinas bajo el japonés" checked={progress.settings.romaji} onChange={(v) => setSetting('romaji', v)} />
        <Toggle label="Voz japonesa" detail="Leer en voz alta frases y ejercicios de escucha" checked={progress.settings.voice} onChange={(v) => setSetting('voice', v)} />
        {paused && (
          <div className="paused-line">
            <span>
              Audio en pausa hasta las{' '}
              {new Date(progress.settings.audioPausedUntil).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resumeAudio}>Reactivar</button>
          </div>
        )}
        {progress.settings.voice && (
          <label className="setting">
            <span>
              <strong>Velocidad de la voz</strong>
              <small>{progress.settings.rate < 0.85 ? 'Pausada' : progress.settings.rate > 1.05 ? 'Rápida' : 'Natural'} · ×{progress.settings.rate.toFixed(2)}</small>
            </span>
            <input type="range" min={0.7} max={1.2} step={0.05} value={progress.settings.rate} onChange={(e) => setSetting('rate', Number(e.target.value))} />
          </label>
        )}
        {progress.settings.voice && (
          <Toggle
            label="Voces grabadas"
            detail="Usa voces generadas con VOICEVOX en lugar de la voz del móvil"
            checked={progress.settings.recordedVoices}
            onChange={(v) => setSetting('recordedVoices', v)}
          />
        )}
        <Toggle label="Efectos de sonido" checked={progress.settings.sfx} onChange={(v) => setSetting('sfx', v)} />
        <Toggle label="Vibrar al fallar" checked={progress.settings.vibrate} onChange={(v) => setSetting('vibrate', v)} />
        {progress.settings.voice && <VoiceCheck />}
      </div>

      <div className="card">
        <h3>App y datos</h3>
        {install ? (
          <button type="button" className="btn btn-ink btn-block" onClick={install}>Instalar en este dispositivo</button>
        ) : (
          <p className="muted small">{isStandalone() ? '✓ NiponPlay está instalada en este dispositivo.' : 'Para instalarla, abre el menú ⋮ de Chrome y elige «Instalar aplicación» o «Añadir a pantalla de inicio».'}</p>
        )}
        {!progress.settings.recordedVoices ? null : download && download.done < download.total ? (
          <div className="sheet-progress">
            <ProgressBar value={download.done / download.total} />
            <small>
              {download.done}/{download.total}
            </small>
          </div>
        ) : (
          <button type="button" className="btn btn-secondary btn-block" onClick={downloadAudio}>
            {download || audioOffline ? 'Audios descargados ✓ · volver a descargar' : 'Descargar audios para usar sin conexión'}
          </button>
        )}
        <p className="muted small">Tu progreso se guarda solo en este dispositivo. Haz una copia si vas a cambiar de móvil.</p>
        <div className="row">
          <button type="button" className="btn btn-secondary grow" onClick={() => exportProgress(progress)}>Exportar copia</button>
          <button type="button" className="btn btn-secondary grow" onClick={() => fileRef.current?.click()}>Importar copia</button>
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

      <div className="card credits">
        <h3>Créditos</h3>
        <p className="small">
          Voces grabadas (opcionales): <span lang="ja">VOICEVOX:冥鳴ひまり</span> · <span lang="ja">VOICEVOX:玄野武宏</span>
        </p>
      </div>

      </div>
      </div>

      <p className="muted small center">NiponPlay · v{__APP_VERSION__}</p>

      {confirmReset && (
        <Sheet onClose={() => setConfirmReset(false)}>
          <h3>¿Borrar todo el progreso?</h3>
          <p className="muted">Perderás puntos, rachas y sellos. No se puede deshacer.</p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setConfirmReset(false)}>Cancelar</button>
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
