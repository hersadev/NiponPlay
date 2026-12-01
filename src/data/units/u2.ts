import type { Unit } from '../../types';
import { L, P } from '../line';

export const u2: Unit = {
  id: 'u2',
  title: 'Presentarse',
  titleJp: 'じこしょうかい',
  description: 'Di cómo te llamas, a qué te dedicas y pregunta a los demás.',
  color: '#1b74c8',
  n5: ['A は B です', 'Negación: じゃありません', 'なん (¿qué?)', 'さん detrás del nombre', 'も (también)'],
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
  lessons: [
    {
      id: 'u2-l1',
      title: 'Me llamo…',
      kind: 'learn',
      phrases: ['u2-hajimemashite', 'u2-watashiwa', 'u2-yoroshiku'],
      respond: [
        { context: 'Alguien a quien no conocías se presenta.', npc: L('はじめまして|hajimemashite 。 たなか|tanaka です|desu 。', 'Encantada. Soy Tanaka.'), answer: 'u2-hajimemashite', wrong: ['u1-oyasumi', 'u1-douitashimashite'] },
      ],
    },
    {
      id: 'u2-l2',
      title: '¿Cómo te llamas?',
      kind: 'learn',
      phrases: ['u2-onamae', 'u2-tanakadesu', 'u2-kochirakoso'],
      respond: [
        { npc: 'u2-onamae', answer: 'u2-watashiwa', wrong: ['u2-kochirakoso', 'u1-ogenki'] },
        { npc: 'u2-yoroshiku', answer: 'u2-kochirakoso', wrong: ['u2-onamae', 'u1-sumimasen'] },
      ],
    },
    {
      id: 'u2-l3',
      title: 'Profesiones',
      kind: 'learn',
      phrases: ['u2-gakusei', 'u2-kaishain', 'u2-oshigoto'],
      respond: [
        { context: 'Estudias en la universidad.', npc: 'u2-oshigoto', answer: 'u2-gakusei', wrong: ['u2-kaishain', 'u2-hajimemashite'] },
        { context: 'Trabajas en una empresa.', npc: 'u2-oshigoto', answer: 'u2-kaishain', wrong: ['u2-gakusei', 'u2-onamae'] },
      ],
    },
    {
      id: 'u2-l4',
      title: 'Sí y no',
      kind: 'learn',
      phrases: ['u2-tanakasan', 'u2-haisou', 'u2-iie'],
      respond: [
        { context: 'Trabajas en una empresa.', npc: L('アレックス|arekkusu さん|san は|wa がくせい|gakusei です|desu か|ka 。', '¿Eres estudiante, Alex?'), answer: 'u2-iie', wrong: ['u2-haisou', 'u2-kochirakoso'] },
        { context: 'Estudias en la universidad.', npc: L('アレックス|arekkusu さん|san は|wa がくせい|gakusei です|desu か|ka 。', '¿Eres estudiante, Alex?'), answer: 'u2-haisou', wrong: ['u2-iie', 'u1-sayounara'] },
      ],
    },
    {
      id: 'u2-c',
      title: 'Primer día de clase',
      kind: 'conversation',
      conversation: {
        scene: 'Primer día en la escuela de idiomas de Osaka. Un chico se sienta a tu lado.',
        partner: { name: 'Kenta', avatar: '🧑', voice: 'm' },
        turns: [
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
    },
  ],
  guide: [
    {
      title: 'A は B です (A es B)',
      body: 'La frase básica: «A es B». は marca de qué hablas (el tema) y です cierra la frase de forma educada.',
      examples: [{ jp: 'わたしは がくせいです。', ro: 'watashi wa gakusei desu.', es: 'Soy estudiante.' }],
    },
    {
      title: 'Negar con じゃありません (no es)',
      body: 'Para decir «no es», cambia です por じゃありません.',
      examples: [{ jp: 'がくせいじゃありません。', ro: 'gakusei ja arimasen.', es: 'No soy estudiante.' }],
    },
    {
      title: 'さん (señor/a), solo para los demás',
      body: 'Añade さん al nombre o apellido de otra persona para hablar con respeto. Nunca lo uses con tu propio nombre.',
    },
    {
      title: 'Sobra el «yo»',
      body: 'Si el contexto está claro, el sujeto se omite: たなかです (soy Tanaka) basta para presentarte. Repetir わたし (yo) en cada frase suena forzado.',
    },
  ],
};
