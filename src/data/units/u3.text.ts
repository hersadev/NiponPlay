import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u3: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u3-okuni', 'おくに|okuni は|wa どちら|dochira です|desu か|ka', '¿De qué país eres?', 'Forma educada de preguntar por el país de origen.'),
    P('u3-supeinkara', 'スペイン|supein から|kara きました|kimashita', 'Vengo de España'),
    P('u3-mekishiko', 'メキシコ|mekishiko から|kara きました|kimashita', 'Vengo de México'),
    P('u3-supeinjin', 'わたし|watashi は|wa スペイン|supein じん|jin です|desu', 'Soy español/a', 'País + じん (jin) = nacionalidad.'),
    P('u3-nihonjin', 'たなか|tanaka さん|san は|wa にほん|nihon じん|jin です|desu', 'Tanaka es japonés/a'),
    P('u3-supeingo', 'スペイン|supein ご|go が|ga できます|dekimasu か|ka', '¿Sabes hablar español?', 'País + ご (go) = su idioma.'),
    P('u3-sukoshi', 'すこし|sukoshi できます|dekimasu', 'Sé un poco'),
    P('u3-dokosunde', 'どこ|doko に|ni すんで|sunde います|imasu か|ka', '¿Dónde vives?'),
    P('u3-oosaka', 'おおさか|oosaka に|ni すんで|sunde います|imasu', 'Vivo en Osaka'),
    P('u3-benkyou', 'にほんご|nihongo を|o べんきょう|benkyou して|shite います|imasu', 'Estudio japonés', 'を se escribe «wo» pero se pronuncia «o».'),
    P('u3-jouzu', 'にほんご|nihongo が|ga じょうず|jouzu です|desu ね|ne', '¡Qué bien hablas japonés!'),
    P('u3-madamada', 'いいえ|iie 、 まだまだ|madamada です|desu', 'Qué va, aún me falta mucho', 'Ante un cumplido, lo normal en Japón es quitarse mérito.'),
  ],
  respond: {
    'u3-l1': [
      { context: 'Eres de España.', npc: 'u3-okuni', answer: 'u3-supeinkara', wrong: ['u3-mekishiko', 'u2-kochirakoso'] },
      { context: 'Eres de México.', npc: 'u3-okuni', answer: 'u3-mekishiko', wrong: ['u3-supeinkara', 'u1-ogenki'] },
    ],
    'u3-l2': [
      { context: 'Chapurreas algo de inglés.', npc: L('えいご|eigo が|ga できます|dekimasu か|ka 。', '¿Sabes hablar inglés?'), answer: 'u3-sukoshi', wrong: ['u3-supeinjin', 'u2-oshigoto'] },
    ],
    'u3-l3': [
      { npc: 'u3-dokosunde', answer: 'u3-oosaka', wrong: ['u3-okuni', 'u2-gakusei'] },
    ],
    'u3-l4': [
      { npc: 'u3-jouzu', answer: 'u3-madamada', wrong: ['u2-haisou', 'u1-ogenki'] },
      { npc: L('なに|nani を|o べんきょう|benkyou して|shite います|imasu か|ka 。', '¿Qué estudias?'), answer: 'u3-benkyou', wrong: ['u3-oosaka', 'u3-sukoshi'] },
    ],
  },
  turns: {
    'u3-c': [
        { npc: L('すみません|sumimasen 、 おくに|okuni は|wa どちら|dochira です|desu か|ka 。', 'Perdona, ¿de qué país eres?') },
        { me: { answer: 'u3-supeinkara', wrong: ['u3-oosaka', 'u3-sukoshi'], hint: 'Eres de España.' } },
        { npc: L('へえ|hee 、 スペイン|supein です|desu か|ka 。 にほんご|nihongo が|ga じょうず|jouzu です|desu ね|ne 。', '¡Anda, de España! Hablas muy bien japonés.') },
        { me: { answer: 'u3-madamada', wrong: ['u2-haisou', 'u2-yoroshiku'], hint: 'Sé modesto/a.' } },
        { npc: L('どこ|doko に|ni すんで|sunde います|imasu か|ka 。', '¿Dónde vives?') },
        { me: { answer: 'u3-oosaka', wrong: ['u3-mekishiko', 'u2-tanakadesu'] } },
        { npc: L('わたし|watashi も|mo おおさか|oosaka です|desu 。 あ|a 、 わたし|watashi は|wa ここ|koko で|de 。', '¡Yo también soy de Osaka! Ah, yo me bajo aquí.') },
        { me: { answer: 'u1-sayounara', wrong: ['u1-ohayou', 'u3-okuni'] } },
    ],
  },
};

export default text;
