import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Mi primer konbini */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, tenin: { name: 'Dependiente', avatar: '🧑‍💼', voice: 'm' } },
  steps: [
    n('アレックス|arekkusu|Alex は|wa|(tema) コンビニ|konbini|tienda_24_h に|ni|a いきます|ikimasu|va 。', 'Alex va a una tienda 24 horas.'),
    s('tenin', 'いらっしゃいませ|irasshaimase|¡bienvenido/a! 。', '¡Bienvenido/a!'),
    q('Al entrar, el dependiente dice «irasshaimase». ¿Qué se suele hacer?', 'Nada, como mucho una leve inclinación', 'Responder también «irasshaimase»', 'Decir «gochisousama deshita»'),
    n('アレックス|arekkusu|Alex は|wa|(tema) おべんとう|obentou|bento と|to|y おちゃ|ocha|té を|o|(objeto) かいます|kaimasu|compra 。', 'Alex compra un bento y un té.'),
    s('tenin', 'おべんとう|obentou|bento 、 あたためます|atatamemasu|caliento か|ka|(pregunta) 。', '¿Le caliento el bento?'),
    c(
      'Responde',
      [L('いいえ|iie|no 、 だいじょうぶ|daijoubu|está_bien です|desu|(es) 。', 'No, así está bien.'), 'tenin', L('かしこまりました|kashikomarimashita|entendido 。', 'Entendido.')],
      [L('はい|hai|sí 、 おねがいします|onegaishimasu|por_favor 。', 'Sí, por favor.'), 'tenin', L('しょうしょう|shoushou|un_momento おまち|omachi|espere ください|kudasai|por_favor 。', 'Espere un momento, por favor.')],
    ),
    s('tenin', 'ぜんぶ|zenbu|todo で|de|en_total ろっぴゃく|roppyaku|seiscientos えん|en|yenes です|desu|son 。', 'En total son 600 yenes.'),
    q('¿Cuánto cuesta todo?', '600 yenes', '300 yenes', '800 yenes'),
    s('alex', 'カード|kaado|tarjeta で|de|con いい|ii|bien です|desu|está か|ka|(pregunta) 。', '¿Puedo pagar con tarjeta?'),
    s('tenin', 'はい|hai|sí 、 どうぞ|douzo|adelante 。', 'Sí, adelante.'),
    n('アレックス|arekkusu|Alex は|wa|(tema) こうえん|kouen|parque で|de|en おべんとう|obentou|bento を|o|(objeto) たべます|tabemasu|come 。', 'Alex se come el bento en el parque.'),
    s('alex', 'いただきます|itadakimasu|¡que_aproveche! 。 … おいしい|oishii|¡qué_rico! ！', 'Que aproveche… ¡Qué rico!'),
    q('¿Dónde se come Alex el bento?', 'En el parque', 'En la tienda', 'En casa'),
  ],
};

export default story;
