import { challengeAvailableFrom, CHALLENGE_COOLDOWN_DAYS, type ChallengeStatus, type Progress } from '../engine/progress';

function longDate(key: string) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
}

/** Explicación de por qué no se puede hacer el desafío ahora (null si se puede). */
export function challengeNote(status: ChallengeStatus, p: Progress): string | null {
  switch (status) {
    case 'available':
      return null;
    case 'locked':
      return 'Los omamori se desbloquean al completar las líneas A y B de la ruta.';
    case 'hasOmamori':
      return 'El desafío solo está disponible cuando no te queda ningún omamori.';
    case 'cooldown': {
      const from = challengeAvailableFrom(p);
      return `Solo se puede ganar un omamori con el desafío cada ${CHALLENGE_COOLDOWN_DAYS} días. Vuelve el ${from ? longDate(from) : 'próximo día'}.`;
    }
    case 'failedToday':
      return 'Hoy ya has usado tu intento del desafío. Vuelve mañana para intentarlo otra vez.';
    case 'needsLessons':
      return 'Completa tu primera lección para desbloquear el desafío.';
  }
}
