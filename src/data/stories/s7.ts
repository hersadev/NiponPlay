import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Fuegos artificiales */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, yuki: { name: 'Yuki', avatar: '👧', voice: 'f' } },
  steps: [
    n('はちがつ|hachigatsu|agosto です|desu|es 。 きょう|kyou|hoy は|wa|(tema) はなび|hanabi|fuegos_artificiales の|no|de おまつり|omatsuri|festival です|desu|hay 。', 'Es agosto. Hoy hay festival de fuegos artificiales.'),
    s('yuki', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 はなび|hanabi|fuegos_artificiales を|o|(objeto) みに|mini|a_ver いきません|ikimasen|vamos か|ka|(pregunta) 。', 'Alex, ¿vamos a ver los fuegos artificiales?'),
    c(
      'Acepta y pregunta la hora',
      [L('はい|hai|sí 、 ぜひ|zehi|¡claro! 。 なんじ|nanji|qué_hora に|ni|a あいましょう|aimashou|quedamos か|ka|(pregunta) 。', '¡Sí, claro! ¿A qué hora quedamos?'), 'yuki', L('しちじ|shichiji|las_siete に|ni|a えき|eki|estación で|de|en あいましょう|aimashou|quedemos 。', 'Quedemos a las siete en la estación.')],
      [L('いい|ii|bien です|desu|está ね|ne|¿eh? ！ なんじ|nanji|qué_hora に|ni|a あいましょう|aimashou|quedamos か|ka|(pregunta) 。', '¡Buena idea! ¿A qué hora quedamos?'), 'yuki', L('しちじ|shichiji|las_siete に|ni|a えき|eki|estación で|de|en あいましょう|aimashou|quedemos 。', 'Quedemos a las siete en la estación.')],
    ),
    q('¿A qué hora quedan?', 'A las siete', 'A las tres', 'A las nueve y media'),
    q('¿Dónde quedan?', 'En la estación', 'En el karaoke', 'En el parque'),
    n('しちじ|shichiji|las_siete です|desu|son 。 でも|demo|pero ゆき|yuki|Yuki が|ga|(sujeto) いません|imasen|no_está 。', 'Son las siete. Pero Yuki no está.'),
    s('alex', 'あれ|are|¿eh? ？ ゆき|yuki|Yuki さん|san|(sr./sra.) は|wa|(tema) どこ|doko|dónde です|desu|está か|ka|(pregunta) 。', '¿Eh? ¿Dónde está Yuki?'),
    n('しちじ|shichiji|las_siete はん|han|y_media に|ni|a ゆき|yuki|Yuki が|ga|(sujeto) きます|kimasu|llega 。', 'A las siete y media llega Yuki.'),
    s('yuki', 'ごめんなさい|gomennasai|lo_siento ！ でんしゃ|densha|tren が|ga|(sujeto) おくれました|okuremashita|se_retrasó 。', '¡Lo siento! El tren se ha retrasado.'),
    q('¿Por qué llega tarde Yuki?', 'Su tren se retrasó', 'Se quedó dormida', 'Se perdió por el camino'),
    c(
      'Responde',
      [L('だいじょうぶ|daijoubu|no_pasa_nada です|desu|(es) よ|yo|(¡eh!) 。', 'No pasa nada.'), 'yuki', L('ありがとう|arigatou|gracias 。 あ|a|ah 、 はなび|hanabi|fuegos が|ga|(sujeto) はじまります|hajimarimasu|empiezan ！', 'Gracias. ¡Ah, empiezan los fuegos!')],
      [L('いい|ii|bien です|desu|está よ|yo|(¡eh!) 。 いきましょう|ikimashou|vamos ！', 'Tranquila. ¡Vamos!'), 'yuki', L('はい|hai|sí ！ あ|a|ah 、 はなび|hanabi|fuegos が|ga|(sujeto) はじまります|hajimarimasu|empiezan ！', '¡Sí! ¡Ah, empiezan los fuegos!')],
    ),
    n('そら|sora|cielo に|ni|en おおきい|ookii|grandes はなび|hanabi|fuegos_artificiales 。 ドーン|doon|¡bum! ！', 'Grandes fuegos artificiales en el cielo. ¡Bum!'),
    s('alex', 'きれい|kirei|bonito です|desu|es ね|ne|¿eh? ！', '¡Qué bonito!'),
    s('yuki', 'はい|hai|sí 。 らいねん|rainen|el_año_que_viene も|mo|también いっしょ|issho|juntos に|ni|(adv.) みましょう|mimashou|veámoslos 。', 'Sí. El año que viene también los veremos juntos.'),
  ],
};

export default story;
