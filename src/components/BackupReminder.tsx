import { useState } from 'react';
import { addDays, dayKey, diffDays } from '../engine/dates';
import { backupDue, BACKUP_EVERY_DAYS, BACKUP_EVERY_DAYS_AT_RISK, BACKUP_SNOOZE_DAYS } from '../engine/backup';
import { storageAtRisk } from '../services/install';
import { readLocal, writeLocal } from '../services/storage';
import { useStore } from '../state/store';

/** Día (YYYY-MM-DD) hasta el que el aviso está escondido en este dispositivo. */
const SNOOZE_KEY = 'niponplay:backup-snooze';

/**
 * Aviso en la pantalla principal cuando hace tiempo que no se guarda una copia del
 * progreso (que solo vive en este navegador).
 */
export function BackupReminder() {
  const { progress, backupNow } = useStore();
  const [snoozedUntil, setSnoozedUntil] = useState(() => readLocal(SNOOZE_KEY));
  const today = dayKey();
  const atRisk = storageAtRisk();
  const due = backupDue(progress, new Date(), atRisk ? BACKUP_EVERY_DAYS_AT_RISK : BACKUP_EVERY_DAYS);
  if (!due || (snoozedUntil && diffDays(today, snoozedUntil) > 0)) return null;

  return (
    <section className="streak-reminder backup-reminder" role="status">
      <span className="streak-reminder-kanji" lang="ja" aria-hidden="true">
        守
      </span>
      <div className="grow">
        <strong>{due.never ? 'Guarda una copia de tu progreso' : `Hace ${due.days} días que no guardas copia`}</strong>
        <p>
          {atRisk
            ? 'Safari borra los datos de las webs que no abres en 7 días, y con ellos tu progreso. Guarda una copia o instala NiponPlay en la pantalla de inicio, donde no se borra.'
            : due.never
            ? `Llevas ${due.days} días aprendiendo y tu progreso solo está en este dispositivo. Si cambias de móvil o se borran los datos del navegador, lo perderías.`
            : 'Desde entonces has avanzado. Guarda una copia nueva por si cambias de móvil o se borran los datos del navegador.'}
        </p>
        <div className="row">
          <button type="button" className="btn btn-ink btn-sm" onClick={backupNow}>
            Guardar copia
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              const until = addDays(today, BACKUP_SNOOZE_DAYS);
              writeLocal(SNOOZE_KEY, until);
              setSnoozedUntil(until);
            }}
          >
            Ahora no
          </button>
        </div>
      </div>
    </section>
  );
}
