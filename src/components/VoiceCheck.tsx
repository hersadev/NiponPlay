import { VOICE_SAMPLE } from '../data/utterances';
import { clipsAvailable, speakText, speechSupported, useJapaneseVoice } from '../services/speech';

/** Prueba de la voz japonesa; si no hubiera audios incluidos, explica cómo activar la del móvil. */
export function VoiceCheck() {
  const hasVoice = useJapaneseVoice();
  const clips = clipsAvailable();
  if (!speechSupported()) {
    return <p className="voice-status bad">Este navegador no puede reproducir la voz japonesa. Prueba con Chrome.</p>;
  }
  return (
    <div className="voice-check">
      <p className={`voice-status ${hasVoice ? 'ok' : 'warn'}`}>
        {clips ? 'Voces japonesas naturales incluidas' : hasVoice ? 'Voz japonesa del sistema disponible' : 'No encuentro una voz japonesa instalada'}
      </p>
      <div className="row">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true })}>
          Probar la voz
        </button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText(VOICE_SAMPLE, { force: true, slow: true })}>
          Más despacio
        </button>
      </div>
      {!clips && !hasVoice && (
        <details className="voice-help">
          <summary>Cómo activar la voz en Android</summary>
          <ol>
            <li>Abre <b>Ajustes → Sistema → Idiomas → Salida de texto a voz</b>.</li>
            <li>Elige <b>Servicios de voz de Google</b> y toca el engranaje.</li>
            <li>Entra en <b>Instalar datos de voz</b> y descarga <b>Japonés (日本語)</b>.</li>
          </ol>
        </details>
      )}
    </div>
  );
}
