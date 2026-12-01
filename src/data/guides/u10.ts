import type { GuideSection } from '../../types';

/** Guía de la línea u10: la gramática justa de lo que enseña. */
const guide: GuideSection[] = [
  {
    title: 'Tres niveles de disculpa',
    body: 'ごめんなさい (perdona) con gente cercana, すみません (perdone) para casi todo y もうしわけありません (lo siento muchísimo) cuando el error es serio o hablas con un cliente o un superior.',
  },
  {
    title: 'て + すみません (perdón por…)',
    body: 'Para decir por qué te disculpas, pon el verbo en forma て delante: おくれて すみません (perdón por llegar tarde).',
    examples: [{ jp: 'おそくなって すみません。', ro: 'osoku natte sumimasen.', es: 'Perdón por la tardanza.' }],
  },
  {
    title: 'Responder a una disculpa',
    body: 'Quita importancia con だいじょうぶですよ (no pasa nada) o きにしないでください (no te preocupes). よ al final suena tranquilizador.',
  },
  {
    title: 'しつれいします (con permiso)',
    body: 'Literalmente «cometo una descortesía». Se dice al entrar o salir de un despacho, al pasar entre gente y al colgar el teléfono.',
  },
];

export default guide;
