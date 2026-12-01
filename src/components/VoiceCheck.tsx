import { useEffect } from 'react';
import { VOICE_SAMPLE } from '../data/speechText';
import { clipsAvailable, hasSystemVoice, loadClips, speakText, speechSupported, useJapaneseVoice } from '../services/speech';
import { useStore } from '../state/store';

/** Prueba de la voz japonesa y, si el móvil no tiene, cómo instalarla. */
export function VoiceCheck() {
  const { progress } = useStore();
  useJapaneseVoice(); // se vuelve a pintar cuando el sistema carga sus voces (o llegan las grabadas)
  // Para saber si hay voces grabadas que ofrecer hay que tener su índice.
  useEffect(() => void loadClips().catch(() => {}), []);
  const recorded = progress.settings.recordedVoices && clipsAvailable();
  const system = hasSystemVoice();
  if (!speechSupported()) {
    return <p className="voice-status bad">Este navegador no puede leer en voz alta. Prueba con Chrome.</p>;
  }
  return (
    <div className="voice-check">
      <p className={`voice-status ${recorded || system ? 'ok' : 'warn'}`}>
        {recorded ? 'Usando las voces grabadas' : system ? 'Voz japonesa del móvil disponible' : 'No encuentro una voz japonesa en el móvil'}
      </p>
      <div className="row">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true })}>
          Probar la voz
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true, slow: true })}>
          Más despacio
        </button>
      </div>
      {!recorded && !system && (
        <details className="voice-help" open>
          <summary>Cómo activar la voz japonesa en Android</summary>
          <ol>
            <li>Abre <b>Ajustes → Sistema → Idiomas → Salida de texto a voz</b>.</li>
            <li>Elige <b>Servicios de voz de Google</b> y toca el engranaje.</li>
            <li>Entra en <b>Instalar datos de voz</b> y descarga <b>Japonés (日本語)</b>.</li>
          </ol>
          {clipsAvailable() && <p className="muted small">También puedes activar «Voces grabadas» en los ajustes.</p>}
        </details>
      )}
    </div>
  );
}
