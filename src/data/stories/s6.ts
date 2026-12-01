import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Noche de karaoke */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, yuki: { name: 'Yuki', avatar: '👧', voice: 'f' }, kenta: { name: 'Kenta', avatar: '🧑', voice: 'm' } },
  steps: [
    n('きんようび|kinyoubi|viernes の|no|de よる|yoru|noche 。 アレックス|arekkusu|Alex と|to|y ゆき|yuki|Yuki は|wa|(tema) カラオケ|karaoke|karaoke に|ni|en います|imasu|están 。', 'Viernes por la noche. Alex y Yuki están en el karaoke.'),
    s('yuki', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 なに|nani|qué を|o|(objeto) うたいます|utaimasu|cantas か|ka|(pregunta) 。', 'Alex, ¿qué vas a cantar?'),
    c(
      'Elige canción',
      [
        L('アニメ|anime|anime の|no|de うた|uta|canción を|o|(objeto) うたいます|utaimasu|canto 。', 'Una canción de anime.'),
        'yuki',
        L('いい|ii|bien です|desu|está ね|ne|¿eh? ！ わたし|watashi|yo も|mo|también アニメ|anime|anime が|ga|(sujeto) だいすき|daisuki|encanta です|desu|(es) 。', '¡Genial! A mí también me encanta el anime.'),
      ],
      [
        L('スペイン|supein|España の|no|de うた|uta|canción を|o|(objeto) うたいます|utaimasu|canto 。', 'Una canción española.'),
        'yuki',
        L('わあ|waa|¡hala! 、 たのしみ|tanoshimi|qué_ganas です|desu|(es) ！', '¡Hala, qué ganas de oírla!'),
      ],
    ),
    n('そこ|soko|entonces に|ni|(en_ese_momento) けんた|kenta|Kenta が|ga|(sujeto) きます|kimasu|llega 。', 'En ese momento llega Kenta.'),
    s('kenta', 'こんばんは|konbanwa|buenas_noches ！ おそく|osoku|tarde なって|natte|llegar すみません|sumimasen|perdón 。', '¡Buenas noches! Perdón por llegar tarde.'),
    q('¿Por qué se disculpa Kenta?', 'Porque llega tarde', 'Porque no sabe cantar', 'Porque no le gusta el karaoke'),
    s('yuki', 'けんた|kenta|Kenta くん|kun|(chico) の|no|de しゅみ|shumi|afición は|wa|(tema) うた|uta|cantar です|desu|es よ|yo|(¡eh!) 。', 'La afición de Kenta es cantar, ¿sabes?'),
    s('kenta', 'はい|hai|sí 、 うた|uta|cantar が|ga|(sujeto) だいすき|daisuki|encanta です|desu|(es) 。 でも|demo|pero ダンス|dansu|bailar は|wa|(tema) あまり|amari|no_mucho … 。', 'Sí, me encanta cantar. Pero bailar, no mucho…'),
    q('¿Qué no le gusta mucho a Kenta?', 'Bailar', 'Cantar', 'El anime'),
    n('さんにん|sannin|los_tres は|wa|(tema) じゅういちじ|juuichiji|las_once まで|made|hasta うたいます|utaimasu|cantan 。', 'Los tres cantan hasta las once.'),
    s('yuki', 'たのしかった|tanoshikatta|¡qué_bien_lo_pasé! ！ また|mata|otra_vez いっしょ|issho|juntos に|ni|(adv.) きません|kimasen|venimos か|ka|(pregunta) 。', '¡Lo he pasado genial! ¿Volvemos juntos otro día?'),
    c(
      'Responde a la invitación',
      [L('はい|hai|sí 、 ぜひ|zehi|¡claro! ！', '¡Sí, me encantaría!'), 'yuki', L('やった|yatta|¡bien! ！', '¡Bien!')],
      [L('いい|ii|bien です|desu|está ね|ne|¿eh? 。', '¡Qué buena idea!'), 'yuki', L('じゃあ|jaa|entonces 、 らいしゅう|raishuu|la_semana_que_viene ！', '¡Pues la semana que viene!')],
    ),
    q('¿Hasta qué hora cantan?', 'Hasta las once', 'Hasta las tres', 'Hasta las nueve y media'),
  ],
};

export default story;
