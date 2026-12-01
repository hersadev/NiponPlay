import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u1: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u1-konnichiwa', 'こんにちは|konnichiwa', 'Hola / Buenas tardes', 'El saludo más común durante el día. La は final se pronuncia «wa».'),
    P('u1-ohayou', 'おはよう|ohayou ございます|gozaimasu', 'Buenos días', 'Entre amigos basta con おはよう (ohayou).'),
    P('u1-konbanwa', 'こんばんは|konbanwa', 'Buenas noches (al saludar)', 'Para saludar a alguien por la noche, no para despedirte.'),
    P('u1-arigatou', 'ありがとう|arigatou ございます|gozaimasu', 'Muchas gracias', 'Con amigos, ありがとう (arigatou) a secas.'),
    P('u1-douitashimashite', 'どういたしまして|douitashimashite', 'De nada'),
    P('u1-sumimasen', 'すみません|sumimasen', 'Perdone / Disculpe', 'Sirve para pedir perdón, llamar a un camarero e incluso agradecer una molestia.'),
    P('u1-sayounara', 'さようなら|sayounara', 'Adiós', 'Suena a despedida larga. En el día a día se prefiere じゃあ、また.'),
    P('u1-oyasumi', 'おやすみ|oyasumi なさい|nasai', 'Buenas noches (al irse a dormir)'),
    P('u1-mataashita', 'また|mata あした|ashita', 'Hasta mañana'),
    P('u1-jaamata', 'じゃあ|jaa 、 また|mata', 'Hasta luego'),
    P('u1-ogenki', 'おげんき|ogenki です|desu か|ka', '¿Qué tal estás?', 'Literalmente «¿estás bien de salud?». か al final convierte la frase en pregunta.'),
    P('u1-genki', 'はい|hai 、 げんき|genki です|desu', 'Sí, estoy bien'),
  ],
  respond: {
    'u1-l1': [
      { context: 'Son las 8 de la tarde y te cruzas con un amigo.', npc: 'u1-konbanwa', answer: 'u1-konbanwa', wrong: ['u1-ohayou'] },
      { context: 'Tu vecina te saluda a las 7 de la mañana.', npc: 'u1-ohayou', answer: 'u1-ohayou', wrong: ['u1-konbanwa'] },
    ],
    'u1-l2': [
      { context: 'Has ayudado a una señora con su maleta.', npc: 'u1-arigatou', answer: 'u1-douitashimashite', wrong: ['u1-ohayou', 'u1-konbanwa'] },
      { context: 'Pisas a alguien sin querer en el tren.', npc: L('いたっ|ita ！', '¡Ay!'), answer: 'u1-sumimasen', wrong: ['u1-douitashimashite', 'u1-konbanwa'] },
    ],
    'u1-l3': [
      { context: 'Tu compañero de piso se va a la cama.', npc: 'u1-oyasumi', answer: 'u1-oyasumi', wrong: ['u1-ohayou', 'u1-arigatou'] },
      { context: 'Un compañero de clase se despide; mañana os volvéis a ver.', npc: 'u1-mataashita', answer: 'u1-mataashita', wrong: ['u1-konnichiwa', 'u1-douitashimashite'] },
    ],
    'u1-l4': [
      { npc: 'u1-ogenki', answer: 'u1-genki', wrong: ['u1-douitashimashite', 'u1-oyasumi'] },
      { npc: 'u1-arigatou', answer: 'u1-douitashimashite', wrong: ['u1-ogenki', 'u1-sayounara'] },
    ],
  },
  turns: {
    'u1-c': [
        { npc: L('あ|a 、 おはよう|ohayou ございます|gozaimasu 。', 'Ah, buenos días.') },
        { me: { answer: 'u1-ohayou', wrong: ['u1-konbanwa', 'u1-oyasumi'], hint: 'Es por la mañana.' } },
        { npc: L('おげんき|ogenki です|desu か|ka 。', '¿Qué tal estás?') },
        { me: { answer: 'u1-genki', wrong: ['u1-sayounara', 'u1-douitashimashite'] } },
        { npc: L('これ|kore 、 どうぞ|douzo 。 みかん|mikan です|desu 。', 'Toma, para ti. Son mandarinas.') },
        { me: { answer: 'u1-arigatou', wrong: ['u1-konnichiwa', 'u1-ogenki'], hint: 'Te está regalando algo.' } },
        { npc: L('いいえ|iie 、 いいえ|iie 。 じゃあ|jaa 、 また|mata 。', 'No hay de qué. Bueno, ¡hasta luego!') },
        { me: { answer: 'u1-jaamata', wrong: ['u1-ohayou', 'u1-douitashimashite'] } },
    ],
  },
};

export default text;
