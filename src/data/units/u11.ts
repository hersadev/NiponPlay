import type { Unit } from '../../types';
import { L, P } from '../line';

const KOKO = L('ここ|koko は|wa どう|dou です|desu か|ka 。', '¿Qué te parece este sitio?');
const KOUEN = L('こうえん|kouen は|wa どう|dou でした|deshita か|ka 。', '¿Qué tal el parque?');

export const u11: Unit = {
  id: 'u11',
  title: 'Paisajes',
  titleJp: 'けしき',
  description: 'Describe montañas, mares y estaciones, y comenta el tiempo durante un viaje.',
  color: '#f59f00',
  n5: ['Adjetivos い y な', '〜ています (acción en curso)', 'とても (muy)', 'ね para compartir'],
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
  lessons: [
    {
      id: 'u11-l1',
      title: '¡Qué bonito!',
      kind: 'learn',
      phrases: ['u11-kirei', 'u11-sugoi', 'u11-keshiki'],
      respond: [
        { context: 'Visitas el jardín de un templo.', npc: L('この|kono にわ|niwa 、 どう|dou です|desu か|ka 。', '¿Qué te parece este jardín?'), answer: 'u11-kirei', wrong: ['u10-gomennasai', 'u9-wifi'] },
        { context: 'Desde el mirador se ve toda la ciudad.', npc: KOKO, answer: 'u11-keshiki', wrong: ['u10-shitsurei', 'u8-urikire'] },
      ],
    },
    {
      id: 'u11-l2',
      title: 'Montañas y mar',
      kind: 'learn',
      phrases: ['u11-fujisan', 'u11-yama', 'u11-umi', 'u11-shizuka'],
      respond: [
        {
          context: 'Por la ventanilla del tren aparece un volcán enorme con la cima nevada.',
          npc: L('なに|nani が|ga みえます|miemasu か|ka 。', '¿Qué se ve?'),
          answer: 'u11-fujisan',
          wrong: ['u11-umi', 'u10-okurete'],
        },
        { context: 'Estás en una playa de Okinawa.', npc: KOKO, answer: 'u11-umi', wrong: ['u11-yama', 'u9-eakon'] },
        { context: 'Paseas por un templo en el que no hay nadie más.', npc: KOKO, answer: 'u11-shizuka', wrong: ['u11-umi', 'u10-shukudai'] },
      ],
    },
    {
      id: 'u11-l3',
      title: 'Las estaciones',
      kind: 'learn',
      phrases: ['u11-sakura', 'u11-kouyou', 'u11-yuki'],
      respond: [
        { context: 'Es abril y el parque está todo rosa.', npc: KOUEN, answer: 'u11-sakura', wrong: ['u11-yuki', 'u11-kouyou'] },
        { context: 'Es noviembre y los árboles están rojos.', npc: KOUEN, answer: 'u11-kouyou', wrong: ['u11-sakura', 'u11-yuki'] },
        { context: 'Miras por la ventana y todo está blanco.', npc: L('そと|soto は|wa どう|dou です|desu か|ka 。', '¿Qué tal fuera?'), answer: 'u11-yuki', wrong: ['u11-sakura', 'u11-umi'] },
      ],
    },
    {
      id: 'u11-l4',
      title: 'De excursión',
      kind: 'learn',
      phrases: ['u11-tenki', 'u11-samui', 'u11-issho'],
      respond: [
        { context: 'Una mañana de primavera, con sol y sin viento.', npc: 'u1-ohayou', answer: 'u11-tenki', wrong: ['u11-samui', 'u11-yuki'] },
        { context: 'Es enero y estáis en lo alto de una montaña.', npc: L('かぜ|kaze が|ga つよい|tsuyoi です|desu ね|ne 。', 'Hace mucho viento, ¿eh?'), answer: 'u11-samui', wrong: ['u11-tenki', 'u11-sakura'] },
        { context: 'Queréis un recuerdo del viaje.', npc: L('いい|ii けしき|keshiki です|desu ね|ne 。', 'Qué buen paisaje, ¿eh?'), answer: 'u11-issho', wrong: ['u10-okurete', 'u9-nimotsu'] },
      ],
    },
    {
      id: 'u11-c',
      title: 'Excursión a Hakone',
      kind: 'conversation',
      conversation: {
        scene: 'Yuki y tú pasáis el día en Hakone, junto a un lago con vistas al monte Fuji.',
        partner: { name: 'Yuki', avatar: '👧', voice: 'f' },
        turns: [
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
    },
  ],
  guide: [
    {
      title: 'Adjetivos い (i) y な (na)',
      body: 'Los adjetivos い acaban en い: たかい (alto), あおい (azul), さむい (frío). Los な no: しずか (tranquilo). Ojo: きれい (bonito) parece un adjetivo い, pero es な.',
      examples: [
        { jp: 'たかい やま', ro: 'takai yama', es: 'una montaña alta' },
        { jp: 'しずかな ところ', ro: 'shizuka na tokoro', es: 'un sitio tranquilo' },
      ],
    },
    {
      title: 'みえます (se ve)',
      body: 'Lo que se ve lleva が: ふじさんが みえます (se ve el monte Fuji). Es distinto de みます (miro), que es «mirar» a propósito.',
    },
    {
      title: '〜て います: lo que está pasando',
      body: 'Verbo en forma て + います describe algo en curso o un estado: ゆきが ふっています (está nevando), さくらが さいています (los cerezos están en flor).',
    },
    {
      title: 'ね (¿verdad?) para compartir la emoción',
      body: 'ね al final busca que el otro esté de acuerdo. Ante un paisaje, きれいですね (qué bonito, ¿verdad?) suena mucho más natural que きれいです (es bonito) a secas.',
    },
  ],
};
