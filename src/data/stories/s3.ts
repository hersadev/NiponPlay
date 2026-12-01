import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Ramen en Osaka */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, maria: { name: 'María', avatar: '👩', voice: 'f' }, tenin: { name: 'Cocinero', avatar: '👨‍🍳', voice: 'm' } },
  steps: [
    n('よる|yoru|noche です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) おおさか|oosaka|Osaka の|no|de ラーメンや|raamenya|restaurante_de_ramen に|ni|en います|imasu|está 。', 'Es de noche. Alex está en un restaurante de ramen de Osaka.'),
    n('となり|tonari|al_lado に|ni|en おんな|onna|mujer の|no|(de) ひと|hito|persona が|ga|(sujeto) います|imasu|hay 。', 'A su lado hay una mujer.'),
    s('maria', 'すみません|sumimasen|perdona 、 スペイン|supein|España の|no|de かた|kata|persona_(cortés) です|desu|eres か|ka|(pregunta) 。', 'Perdona, ¿eres de España?'),
    c(
      'Responde',
      [L('はい|hai|sí 、 そう|sou|así です|desu|es 。 スペイン|supein|España から|kara|desde きました|kimashita|vine 。', 'Sí, así es. Vengo de España.'), 'maria', L('わたし|watashi|yo は|wa|(tema) メキシコ|mekishiko|México から|kara|desde きました|kimashita|vine 。', 'Yo vengo de México.')],
      [L('はい|hai|sí 。 わたし|watashi|yo は|wa|(tema) スペイン|supein|España じん|jin|(nacionalidad) です|desu|soy 。', 'Sí. Soy español/a.'), 'maria', L('わたし|watashi|yo は|wa|(tema) メキシコ|mekishiko|México じん|jin|(nacionalidad) です|desu|soy 。', 'Yo soy mexicana.')],
    ),
    s('maria', 'マリア|maria|María です|desu|soy 。 とうきょう|toukyou|Tokio に|ni|en すんで|sunde|viviendo います|imasu|estoy 。', 'Soy María. Vivo en Tokio.'),
    q('¿De dónde es María?', 'De México', 'De España', 'De Japón'),
    q('¿Dónde vive María?', 'En Tokio', 'En Osaka', 'En Kioto'),
    s('maria', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 にほんご|nihongo|japonés が|ga|(sujeto) じょうず|jouzu|hábil です|desu|eres ね|ne|¿eh? 。', 'Alex, qué bien hablas japonés.'),
    c(
      'Responde al cumplido',
      [L('いいえ|iie|no 、 まだまだ|madamada|aún_me_falta です|desu|(es) 。', 'Qué va, aún me falta mucho.'), 'maria', L('わたし|watashi|yo も|mo|también まだまだ|madamada|aún_me_falta です|desu|(es) 。', 'A mí también me falta mucho.')],
      [L('はい|hai|sí 、 そう|sou|así です|desu|es 。', 'Sí, así es.'), 'narrador', L('マリア|maria|María は|wa|(tema) すこし|sukoshi|un_poco わらいます|waraimasu|se_ríe 。', 'María se ríe un poco.')],
    ),
    s('tenin', 'おまたせ|omatase|perdón_por_la_espera しました|shimashita|(he_hecho) 。 ラーメン|raamen|ramen です|desu|aquí_está 。', 'Perdón por la espera. Aquí tienen el ramen.'),
    s('alex', 'いただきます|itadakimasu|¡que_aproveche! ！', '¡Que aproveche!'),
    n('ふたり|futari|los_dos は|wa|(tema) スペイン|supein|España ご|go|idioma で|de|en はなします|hanashimasu|hablan 。', 'Los dos hablan en español.'),
    q('¿En qué idioma acaban hablando?', 'En español', 'En japonés', 'En inglés'),
  ],
};

export default story;
