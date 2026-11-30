import { speakText, speechSupported, useJapaneseVoice } from '../services/speech';

/** Estado de la voz japonesa del móvil, con botón de prueba e instrucciones. */
export function VoiceCheck() {
  const hasVoice = useJapaneseVoice();
  if (!speechSupported()) {
    return <p className="voice-status bad">Este navegador no permite leer texto en voz alta. Prueba con Chrome.</p>;
  }
  return (
    <div className="voice-check">
      <p className={`voice-status ${hasVoice ? 'ok' : 'warn'}`}>
        {hasVoice ? '✓ Voz japonesa disponible' : '⚠️ No encuentro una voz japonesa instalada'}
      </p>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => speakText('こんにちは。よろしくおねがいします。', { force: true })}>
        🔊 Probar la voz
      </button>
      {!hasVoice && (
        <details className="voice-help">
          <summary>Cómo activar la voz en Android</summary>
          <ol>
            <li>Abre <b>Ajustes → Sistema → Idiomas → Salida de texto a voz</b> (o busca «texto a voz»).</li>
            <li>Elige <b>Servicios de voz de Google</b> y toca el engranaje ⚙️.</li>
            <li>Entra en <b>Instalar datos de voz</b>, busca <b>Japonés (日本語)</b> y descárgalo.</li>
            <li>Vuelve a abrir NiponPlay.</li>
          </ol>
          <p className="muted small">Sin voz japonesa la app funciona igual, pero sin los ejercicios de escucha.</p>
        </details>
      )}
    </div>
  );
}
