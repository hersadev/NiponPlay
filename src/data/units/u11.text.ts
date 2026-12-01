import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u11: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const KOKO = L('ここ|koko は|wa どう|dou です|desu か|ka 。', '¿Qué te parece este sitio?');
const KOUEN = L('こうえん|kouen は|wa どう|dou でした|deshita か|ka 。', '¿Qué tal el parque?');

const text: LineText = {
  phrases: [
    P('u11-kirei', 'きれい|kirei です|desu ね|ne', '¡Qué bonito!'),
    P('u11-sugoi', 'わあ|waa 、 すごい|sugoi ！', '¡Hala, increíble!'),
    P('u11-keshiki', 'けしき|keshiki が|ga すばらしい|subarashii です|desu', 'El paisaje es maravilloso'),
    P('u11-fujisan', 'ふじさん|fujisan が|ga みえます|miemasu', 'Se ve el monte Fuji', 'みえます = «se ve», sin hacer nada para verlo.'),
    P('u11-yama', 'やま|yama が|ga たかい|takai です|desu ね|ne', '¡Qué montaña tan alta!'),
    P('u11-umi', 'うみ|umi が|ga とても|totemo あおい|aoi です|desu', 'El mar está azulísimo'),
    P('u11-shizuka', 'ここ|koko は|wa しずか|shizuka です|desu ね|ne', 'Aquí se está muy tranquilo'),
    P('u11-sakura', 'さくら|sakura が|ga さいて|saite います|imasu', 'Los cerezos están en flor', 'Florecen a finales de marzo o principios de abril.'),
    P('u11-kouyou', 'こうよう|kouyou が|ga きれい|kirei です|desu', 'Las hojas de otoño están preciosas', 'こうよう es el rojo y amarillo de los árboles en otoño.'),
    P('u11-yuki', 'ゆき|yuki が|ga ふって|futte います|imasu', 'Está nevando'),
    P('u11-tenki', 'いい|ii てんき|tenki です|desu ね|ne', 'Hace buen tiempo, ¿verdad?', 'El tiempo es el tema estrella para charlar con desconocidos.'),
    P('u11-samui', 'ちょっと|chotto さむい|samui です|desu ね|ne', 'Hace un poco de frío, ¿no?'),
    P('u11-issho', 'いっしょ|issho に|ni しゃしん|shashin を|o とりましょう|torimashou', 'Hagámonos una foto juntos'),
  ],
  respond: {
    'u11-l1': [
      { context: 'Visitas el jardín de un templo.', npc: L('この|kono にわ|niwa 、 どう|dou です|desu か|ka 。', '¿Qué te parece este jardín?'), answer: 'u11-kirei', wrong: ['u10-gomennasai', 'u9-wifi'] },
      { context: 'Desde el mirador se ve toda la ciudad.', npc: KOKO, answer: 'u11-keshiki', wrong: ['u10-shitsurei', 'u8-urikire'] },
    ],
    'u11-l2': [
      {
        context: 'Por la ventanilla del tren aparece un volcán enorme con la cima nevada.',
        npc: L('なに|nani が|ga みえます|miemasu か|ka 。', '¿Qué se ve?'),
        answer: 'u11-fujisan',
        wrong: ['u11-umi', 'u10-okurete'],
      },
      { context: 'Estás en una playa de Okinawa.', npc: KOKO, answer: 'u11-umi', wrong: ['u11-yama', 'u9-eakon'] },
      { context: 'Paseas por un templo en el que no hay nadie más.', npc: KOKO, answer: 'u11-shizuka', wrong: ['u11-umi', 'u10-shukudai'] },
    ],
    'u11-l3': [
      { context: 'Es abril y el parque está todo rosa.', npc: KOUEN, answer: 'u11-sakura', wrong: ['u11-yuki', 'u11-kouyou'] },
      { context: 'Es noviembre y los árboles están rojos.', npc: KOUEN, answer: 'u11-kouyou', wrong: ['u11-sakura', 'u11-yuki'] },
      { context: 'Miras por la ventana y todo está blanco.', npc: L('そと|soto は|wa どう|dou です|desu か|ka 。', '¿Qué tal fuera?'), answer: 'u11-yuki', wrong: ['u11-sakura', 'u11-umi'] },
    ],
    'u11-l4': [
      { context: 'Una mañana de primavera, con sol y sin viento.', npc: 'u1-ohayou', answer: 'u11-tenki', wrong: ['u11-samui', 'u11-yuki'] },
      { context: 'Es enero y estáis en lo alto de una montaña.', npc: L('かぜ|kaze が|ga つよい|tsuyoi です|desu ね|ne 。', 'Hace mucho viento, ¿eh?'), answer: 'u11-samui', wrong: ['u11-tenki', 'u11-sakura'] },
      { context: 'Queréis un recuerdo del viaje.', npc: L('いい|ii けしき|keshiki です|desu ね|ne 。', 'Qué buen paisaje, ¿eh?'), answer: 'u11-issho', wrong: ['u10-okurete', 'u9-nimotsu'] },
    ],
  },
  turns: {
    'u11-c': [
        { npc: L('アレックス|arekkusu さん|san 、 みて|mite ！ ふじさん|fujisan です|desu よ|yo ！', 'Alex, ¡mira! ¡Es el monte Fuji!') },
        { me: { answer: 'u11-sugoi', wrong: ['u10-gomennasai', 'u9-checkout'] } },
        { npc: L('きょう|kyou は|wa よく|yoku みえます|miemasu ね|ne 。', 'Hoy se ve muy bien, ¿eh?') },
        { me: { answer: 'u11-kirei', wrong: ['u8-urikire', 'u10-okurete'] } },
        { npc: L('みずうみ|mizuumi も|mo しずか|shizuka です|desu ね|ne 。', 'El lago también está muy tranquilo.') },
        { me: { answer: 'u11-keshiki', wrong: ['u9-eakon', 'u10-shukudai'] } },
        { npc: L('でも|demo 、 かぜ|kaze が|ga つめたい|tsumetai です|desu ね|ne 。', 'Aunque el viento está frío, ¿eh?') },
        { me: { answer: 'u11-samui', wrong: ['u11-umi', 'u8-mainichi'] } },
        { npc: L('あ|a 、 ここ|koko 、 いい|ii です|desu ね|ne 。', 'Anda, este sitio está genial.') },
        { me: { answer: 'u11-issho', wrong: ['u10-moushiwake', 'u9-sugu'], hint: 'Queréis un recuerdo con el Fuji detrás.' } },
    ],
  },
};

export default text;
