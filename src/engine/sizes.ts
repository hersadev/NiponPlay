/**
 * Tamaños de las sesiones. Van aparte de lessonBuilder para que la portada y el menú los usen
 * sin descargar el generador de ejercicios, que llega al abrir una lección.
 */

/** Frases por sesión de repaso: al menos PRACTICE_MIN y, si hay muchas pendientes, hasta PRACTICE_MAX. */
export const PRACTICE_MIN = 7;
export const PRACTICE_MAX = 10;

/** Preguntas seguidas que hay que acertar para ganar un omamori. */
export const CHALLENGE_LENGTH = 10;
