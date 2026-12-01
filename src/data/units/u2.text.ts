import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u2: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u2-hajimemashite', 'はじめまして|hajimemashite', 'Encantado/a de conocerte', 'Solo se dice la primera vez que conoces a alguien.'),
    P('u2-watashiwa', 'わたし|watashi は|wa アレックス|arekkusu です|desu', 'Soy Alex', 'Los nombres extranjeros se escriben en katakana.'),
    P('u2-yoroshiku', 'よろしく|yoroshiku おねがいします|onegaishimasu', 'Mucho gusto (cuento contigo)', 'Cierra cualquier presentación. Viene a ser «por favor, trátame bien».'),
    P('u2-onamae', 'おなまえ|onamae は|wa なん|nan です|desu か|ka', '¿Cómo te llamas?'),
    P('u2-tanakadesu', 'たなか|tanaka です|desu', 'Soy Tanaka', 'En Japón la gente suele presentarse con el apellido.'),
    P('u2-kochirakoso', 'こちらこそ|kochirakoso', 'Igualmente', 'La respuesta educada a よろしくおねがいします.'),
    P('u2-gakusei', 'わたし|watashi は|wa がくせい|gakusei です|desu', 'Soy estudiante'),
    P('u2-kaishain', 'わたし|watashi は|wa かいしゃいん|kaishain です|desu', 'Soy empleado/a de una empresa'),
    P('u2-oshigoto', 'おしごと|oshigoto は|wa なん|nan です|desu か|ka', '¿A qué te dedicas?'),
    P('u2-tanakasan', 'たなか|tanaka さん|san は|wa がくせい|gakusei です|desu か|ka', '¿Es usted estudiante, Tanaka-san?', 'さん acompaña al nombre de otra persona, nunca al tuyo.'),
    P('u2-haisou', 'はい|hai 、 そう|sou です|desu', 'Sí, así es'),
    P('u2-iie', 'いいえ|iie 、 がくせい|gakusei じゃ|ja ありません|arimasen', 'No, no soy estudiante'),
  ],
  respond: {
    'u2-l1': [
      { context: 'Alguien a quien no conocías se presenta.', npc: L('はじめまして|hajimemashite 。 たなか|tanaka です|desu 。', 'Encantada. Soy Tanaka.'), answer: 'u2-hajimemashite', wrong: ['u1-oyasumi', 'u1-douitashimashite'] },
    ],
    'u2-l2': [
      { npc: 'u2-onamae', answer: 'u2-watashiwa', wrong: ['u2-kochirakoso', 'u1-ogenki'] },
      { npc: 'u2-yoroshiku', answer: 'u2-kochirakoso', wrong: ['u2-onamae', 'u1-sumimasen'] },
    ],
    'u2-l3': [
      { context: 'Estudias en la universidad.', npc: 'u2-oshigoto', answer: 'u2-gakusei', wrong: ['u2-kaishain', 'u2-hajimemashite'] },
      { context: 'Trabajas en una empresa.', npc: 'u2-oshigoto', answer: 'u2-kaishain', wrong: ['u2-gakusei', 'u2-onamae'] },
    ],
    'u2-l4': [
      { context: 'Trabajas en una empresa.', npc: L('アレックス|arekkusu さん|san は|wa がくせい|gakusei です|desu か|ka 。', '¿Eres estudiante, Alex?'), answer: 'u2-iie', wrong: ['u2-haisou', 'u2-kochirakoso'] },
      { context: 'Estudias en la universidad.', npc: L('アレックス|arekkusu さん|san は|wa がくせい|gakusei です|desu か|ka 。', '¿Eres estudiante, Alex?'), answer: 'u2-haisou', wrong: ['u2-iie', 'u1-sayounara'] },
    ],
  },
  turns: {
    'u2-c': [
        { npc: L('はじめまして|hajimemashite 。', 'Encantado.') },
        { me: { answer: 'u2-hajimemashite', wrong: ['u1-oyasumi', 'u2-kochirakoso'] } },
        { npc: L('ぼく|boku は|wa けんた|kenta です|desu 。 おなまえ|onamae は|wa なん|nan です|desu か|ka 。', 'Yo soy Kenta. ¿Cómo te llamas?') },
        { me: { answer: 'u2-watashiwa', wrong: ['u2-tanakadesu', 'u2-oshigoto'], hint: 'Tú eres Alex.' } },
        { npc: L('アレックス|arekkusu さん|san は|wa がくせい|gakusei です|desu か|ka 。', '¿Eres estudiante, Alex?') },
        { me: { answer: 'u2-haisou', wrong: ['u2-kaishain', 'u1-douitashimashite'], hint: 'Estás en tu primer día de clase.' } },
        { npc: L('ぼく|boku も|mo がくせい|gakusei です|desu 。 よろしく|yoroshiku おねがいします|onegaishimasu 。', 'Yo también soy estudiante. Mucho gusto.') },
        { me: { answer: 'u2-kochirakoso', wrong: ['u2-onamae', 'u1-sayounara'] } },
    ],
  },
};

export default text;
