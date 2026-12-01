import type { Unit } from '../../types';
import { L, P } from '../line';

export const u3: Unit = {
  id: 'u3',
  title: '¿De dónde eres?',
  titleJp: 'しゅっしん',
  description: 'Habla de tu país, dónde vives y qué idiomas hablas.',
  color: '#7048e8',
  n5: ['から (desde)', 'Nacionalidad 〜じん e idioma 〜ご', 'どこ / どちら (¿dónde?)', 'できます (saber hacer)', 'Partícula final ね'],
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
  lessons: [
    {
      id: 'u3-l1',
      title: 'Países',
      kind: 'learn',
      phrases: ['u3-okuni', 'u3-supeinkara', 'u3-mekishiko'],
      respond: [
        { context: 'Eres de España.', npc: 'u3-okuni', answer: 'u3-supeinkara', wrong: ['u3-mekishiko', 'u2-kochirakoso'] },
        { context: 'Eres de México.', npc: 'u3-okuni', answer: 'u3-mekishiko', wrong: ['u3-supeinkara', 'u1-ogenki'] },
      ],
    },
    {
      id: 'u3-l2',
      title: 'Nacionalidades e idiomas',
      kind: 'learn',
      phrases: ['u3-supeinjin', 'u3-nihonjin', 'u3-supeingo', 'u3-sukoshi'],
      respond: [
        { context: 'Chapurreas algo de inglés.', npc: L('えいご|eigo が|ga できます|dekimasu か|ka 。', '¿Sabes hablar inglés?'), answer: 'u3-sukoshi', wrong: ['u3-supeinjin', 'u2-oshigoto'] },
      ],
    },
    {
      id: 'u3-l3',
      title: '¿Dónde vives?',
      kind: 'learn',
      phrases: ['u3-dokosunde', 'u3-oosaka'],
      respond: [
        { npc: 'u3-dokosunde', answer: 'u3-oosaka', wrong: ['u3-okuni', 'u2-gakusei'] },
      ],
    },
    {
      id: 'u3-l4',
      title: 'Cumplidos',
      kind: 'learn',
      phrases: ['u3-benkyou', 'u3-jouzu', 'u3-madamada'],
      respond: [
        { npc: 'u3-jouzu', answer: 'u3-madamada', wrong: ['u2-haisou', 'u1-ogenki'] },
        { npc: L('なに|nani を|o べんきょう|benkyou して|shite います|imasu か|ka 。', '¿Qué estudias?'), answer: 'u3-benkyou', wrong: ['u3-oosaka', 'u3-sukoshi'] },
      ],
    },
    {
      id: 'u3-c',
      title: 'En el tren',
      kind: 'conversation',
      conversation: {
        scene: 'En el tren de Kioto, una señora te oye hablar japonés y se interesa por ti.',
        partner: { name: 'Sra. Yamada', avatar: '👩‍🦳', voice: 'f' },
        turns: [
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
    },
  ],
  guide: [
    {
      title: 'から (desde)',
      body: 'から indica el punto de origen. スペインからきました (vengo de España) es la forma natural de decir de dónde vienes.',
      examples: [{ jp: 'メキシコから きました。', ro: 'mekishiko kara kimashita.', es: 'Vengo de México.' }],
    },
    {
      title: 'じん (persona) y ご (idioma)',
      body: 'Detrás del nombre de un país, じん forma la nacionalidad y ご el idioma.',
      examples: [
        { jp: 'にほんじん / にほんご', ro: 'nihonjin / nihongo', es: 'japonés (persona) / japonés (idioma)' },
        { jp: 'スペインじん / スペインご', ro: 'supeinjin / supeingo', es: 'español (persona) / español (idioma)' },
      ],
    },
    {
      title: 'ね (¿verdad?): buscando complicidad',
      body: 'ね al final equivale a «¿verdad?» o «¿eh?». Suaviza la frase y hace partícipe al otro.',
    },
    {
      title: 'Modestia ante los cumplidos',
      body: 'Si te dicen que hablas bien, responder «sí» suena presuntuoso. Lo habitual es いいえ、まだまだです (no, aún me falta mucho).',
    },
  ],
};
