import { useEffect, useRef, useState } from 'react';
import { recognitionSupported } from '../services/recognition';
import { StreakWeek } from '../components/StreakWeek';
import { OmamoriIcon, ProgressBar, Sheet, StreakBadge, Toggle } from '../components/ui';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSONS, learnedPhrases } from '../data';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { dayKey } from '../engine/dates';
import { GOALS, initialProgress, reconcileOnOpen, type Progress, type Settings } from '../engine/progress';
import { practicedToday } from '../engine/streak';
import { MAX_FREEZES, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress, rankOf } from '../engine/xp';
import { isStandalone, storageAtRisk, useInstallPrompt } from '../services/install';
import { importProgress, isPersisted } from '../services/storage';
import { lastBackupLabel } from '../engine/backup';
import { cachedClips, downloadClips } from '../services/audioCache';
import { navigate } from '../state/router';
import { useStore } from '../state/store';

export function Profile() {
  const { progress, update, audioOn, resumeAudio, micOn, resumeMic, backupNow } = useStore();
  const micPaused = progress.settings.speaking && !micOn;
  const paused = progress.settings.voice && !audioOn;
  const install = useInstallPrompt();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  /** Copia leída y puesta al día, a la espera de que se confirme. */
  const [pendingImport, setPendingImport] = useState<ReturnType<typeof reconcileOnOpen> | null>(null);
  const [download, setDownload] = useState<{ done: number; total: number } | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  /** Audios que hay de verdad en la caché (null mientras se mira o si no hay caché). */
  const [offline, setOffline] = useState<{ saved: number; total: number } | null>(null);
  const recorded = progress.settings.recordedVoices;

  useEffect(() => {
    if (recorded) void cachedClips().then(setOffline);
  }, [recorded]);

  /** Si el navegador se ha comprometido a no borrar el progreso (null mientras se mira). */
  const [persisted, setPersisted] = useState<boolean | null>(null);
  useEffect(() => {
    void isPersisted().then(setPersisted);
  }, []);

  /** Descarga los audios que falten para usarlos sin conexión. */
  const downloadAudio = async () => {
    setDownloadError(null);
    const { failed } = await downloadClips((done, total) => setDownload({ done, total }));
    setDownload(null);
    setOffline(await cachedClips());
    if (failed) setDownloadError(`No se pudieron descargar ${failed} audio${failed > 1 ? 's' : ''}. Comprueba la conexión y vuelve a intentarlo.`);
  };
  const audioOffline = !!offline && offline.saved === offline.total;

  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const nextRank = rankOf(level + 1);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const done = completedCount(progress);
  const setSetting = <K extends keyof Settings>(k: K, v: Settings[K]) => update((p) => ({ ...p, settings: { ...p.settings, [k]: v } }));

  return (
    <div className="page">
      <div className="profile-cols">
      <div className="profile-col">
      <div className="card profile-head">
        <span className="rank-seal" lang="ja">{rank.jp}</span>
        <div className="grow">
          <small className="muted">{progress.name ? `${progress.name} · ` : ''}Rango actual · {rank.ro}</small>
          <h2>Nivel {level}</h2>
          <ProgressBar value={inLevel / levelSize} />
          <small className="muted">
            {inLevel}/{levelSize} puntos para <span lang="ja">{nextRank.jp}</span>
          </small>
        </div>
        <p className="muted small rank-note">
          {level <= 10 ? (
            <>
              <span lang="ja">{rank.jp}</span> no es tu nivel, es tu rango: como los cinturones de las artes marciales, se empieza en{' '}
              <span lang="ja">10級</span> y se cuenta hacia atrás hasta <span lang="ja">1級</span>. Después vienen los{' '}
              <span lang="ja">段</span> (dan).
            </>
          ) : (
            <>
              Ya has pasado los <span lang="ja">級</span> (kyuu, de <span lang="ja">10級</span> a <span lang="ja">1級</span>): ahora subes por los{' '}
              <span lang="ja">段</span> (dan), como en las artes marciales.
            </>
          )}
        </p>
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
      <NameCard />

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
        <button type="button" className="setting setting-link" onClick={() => navigate('/basicos')}>
          <span className="basics-link-icon" lang="ja" aria-hidden="true">初</span>
          <span className="grow">
            <strong>Primeros pasos</strong>
            <small>Hiragana, katakana y kanji, qué usar en cada situación y cuándo quitar el romaji</small>
          </span>
          <span aria-hidden="true">→</span>
        </button>
        <div className="setting">
          <span>
            <strong>Tema</strong>
            <small>Automático sigue el modo claro u oscuro del dispositivo</small>
          </span>
          <div className="theme-options" role="radiogroup" aria-label="Tema">
            {THEMES.map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={progress.settings.theme === value}
                className={`theme-opt ${progress.settings.theme === value ? 'selected' : ''}`}
                onClick={() => setSetting('theme', value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <Toggle label="Mostrar romaji" detail="La lectura en letras latinas bajo el japonés" checked={progress.settings.romaji} onChange={(v) => setSetting('romaji', v)} />
        <Toggle
          label="Mostrar kanji"
          detail={<>Las palabras que suelen escribirse con kanji: <span lang="ja">がくせい → 学生</span></>}
          checked={progress.settings.kanji}
          onChange={(v) => setSetting('kanji', v)}
        />
        {progress.settings.kanji && (
          <Toggle label="Furigana" detail="La lectura en kana, en pequeño, encima de cada kanji" checked={progress.settings.furigana} onChange={(v) => setSetting('furigana', v)} />
        )}
        <Toggle label="Ejercicios de escribir" detail="Escribir frases con el teclado japonés o en romaji" checked={progress.settings.writing} onChange={(v) => setSetting('writing', v)} />
        {recognitionSupported() && (
          <Toggle
            label="Ejercicios de hablar"
            detail="Decir frases en voz alta. Para reconocerlas, el navegador envía lo que grabas a su servicio de voz (el de Google, en Chrome), así que necesita conexión. Si prefieres que no salga de tu móvil, desactívalo."
            checked={progress.settings.speaking}
            onChange={(v) => setSetting('speaking', v)}
          />
        )}
        {micPaused && (
          <div className="paused-line">
            <span>
              Ejercicios de hablar en pausa hasta las{' '}
              {new Date(progress.settings.micPausedUntil).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={resumeMic}>Reactivar</button>
          </div>
        )}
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
        {progress.settings.voice && progress.settings.recordedVoices && (
          <div className="setting">
            <span>
              <strong>Voz de Alex</strong>
              <small>El protagonista de las historias, que eres tú</small>
            </span>
            <div className="theme-options" role="radiogroup" aria-label="Voz de Alex">
              {HERO_VOICES.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={progress.settings.heroVoice === value}
                  className={`theme-opt ${progress.settings.heroVoice === value ? 'selected' : ''}`}
                  onClick={() => setSetting('heroVoice', value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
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
        {!recorded ? null : download ? (
          <div className="sheet-progress">
            <ProgressBar value={download.total ? download.done / download.total : 0} />
            <small>
              {download.done}/{download.total}
            </small>
          </div>
        ) : audioOffline ? (
          <p className="muted small">✓ Audios descargados: funcionan sin conexión.</p>
        ) : offline ? (
          <button type="button" className="btn btn-secondary btn-block" onClick={downloadAudio}>
            {offline.saved > 0
              ? `Descargar los ${offline.total - offline.saved} audios que faltan`
              : 'Descargar audios para usar sin conexión'}
          </button>
        ) : null}
        {recorded && downloadError && <p className="small danger-text">{downloadError}</p>}
        <p className="muted small">
          Tu progreso se guarda solo en este dispositivo. Haz una copia de vez en cuando y guárdala fuera del móvil (en la nube o en el correo).
          Última copia: <b>{lastBackupLabel(progress)}</b>.
        </p>
        {storageAtRisk() ? (
          <p className="small danger-text">
            En Safari, las webs que no abres en 7 días pierden sus datos. Añade NiponPlay a la pantalla de inicio (Compartir → «Añadir a pantalla de inicio»)
            para que tu progreso no se borre.
          </p>
        ) : persisted ? (
          <p className="muted small">✓ Este navegador no borrará tu progreso aunque le falte espacio.</p>
        ) : null}
        <div className="row">
          <button type="button" className="btn btn-secondary grow" onClick={backupNow}>Exportar copia</button>
          <button type="button" className="btn btn-secondary grow" onClick={() => fileRef.current?.click()}>Importar copia</button>
        </div>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json,text/plain,.txt"
          hidden
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            setMessage(null);
            try {
              setPendingImport(reconcileOnOpen(await importProgress(f)));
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

      {pendingImport && (
        <Sheet onClose={() => setPendingImport(null)}>
          <h3>¿Sustituir tu progreso por esta copia?</h3>
          <dl className="stat-list">
            <div><dt>Puntos</dt><dd>{pendingImport.progress.xp} <small className="muted">(ahora {progress.xp})</small></dd></div>
            <div><dt>Lecciones</dt><dd>{completedCount(pendingImport.progress)}/{LESSONS.length} <small className="muted">(ahora {done})</small></dd></div>
            <div><dt>Racha</dt><dd>{pendingImport.progress.streak.current} {pendingImport.progress.streak.current === 1 ? 'día' : 'días'}</dd></div>
            <div><dt>Omamori</dt><dd><OmamoriIcon /> {pendingImport.progress.streak.freezes}/{MAX_FREEZES}</dd></div>
          </dl>
          {pendingImport.lost > 0 && (
            <p className="note-line">La racha de {pendingImport.lost} días de la copia se cortó porque han pasado días sin practicar.</p>
          )}
          {pendingImport.usedFreezes > 0 && (
            <p className="note-line">
              Se {pendingImport.usedFreezes > 1 ? 'han gastado' : 'ha gastado'} {pendingImport.usedFreezes} omamori para cubrir los días sin practicar desde la copia.
            </p>
          )}
          <p className="muted">Tu progreso actual en este dispositivo se perderá.</p>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setPendingImport(null)}>Cancelar</button>
          <button
            type="button"
            className="btn btn-ghost btn-block danger-text"
            onClick={() => {
              update(() => pendingImport.progress);
              setPendingImport(null);
              setMessage('✓ Progreso importado.');
            }}
          >
            Sí, importar
          </button>
        </Sheet>
      )}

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

const HERO_VOICES: [Settings['heroVoice'], string][] = [
  ['f', 'Femenina'],
  ['m', 'Masculina'],
];

const THEMES: [Settings['theme'], string][] = [
  ['auto', 'Auto'],
  ['light', 'Claro'],
  ['dark', 'Oscuro'],
];

const completedCount = (p: Progress) => LESSONS.filter((l) => p.completed[l.id]).length;

/** Nombre con el que la app se dirige al usuario. Se guarda al salir del campo o con Intro. */
function NameCard() {
  const { progress, update } = useStore();
  const [draft, setDraft] = useState(progress.name);
  const [saved, setSaved] = useState(false);
  const save = () => {
    const name = cleanName(draft);
    setDraft(name);
    if (name === progress.name) return;
    update((p) => ({ ...p, name, askedName: true }));
    setSaved(true);
  };
  return (
    <div className="card">
      <h3>Tu nombre</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
          (document.activeElement as HTMLElement | null)?.blur();
        }}
      >
        <input
          className="name-input"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value);
            setSaved(false);
          }}
          onBlur={save}
          maxLength={NAME_MAX}
          placeholder="¿Cómo te llamamos?"
          aria-label="Tu nombre"
          autoComplete="given-name"
          autoCapitalize="words"
          enterKeyHint="done"
        />
      </form>
      <p className="muted small">{saved ? 'Guardado.' : 'Aparece en los saludos y en los mensajes de ánimo. Déjalo vacío si prefieres que no se use.'}</p>
    </div>
  );
}
