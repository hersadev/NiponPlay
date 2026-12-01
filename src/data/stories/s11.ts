import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Otoño en Kioto */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, yuki: { name: 'Yuki', avatar: '👧', voice: 'f' } },
  steps: [
    n('じゅういちがつ|juuichigatsu|noviembre です|desu|es 。 アレックス|arekkusu|Alex と|to|y ゆき|yuki|Yuki は|wa|(tema) きょうと|kyouto|Kioto に|ni|en います|imasu|están 。', 'Es noviembre. Alex y Yuki están en Kioto.'),
    n('おてら|otera|templo の|no|de にわ|niwa|jardín は|wa|(tema) こうよう|kouyou|hojas_de_otoño で|de|por あかい|akai|rojo です|desu|está 。', 'El jardín del templo está rojo por las hojas de otoño.'),
    s('yuki', 'みて|mite|mira ！ こうよう|kouyou|hojas_de_otoño が|ga|(sujeto) きれい|kirei|bonitas です|desu|están ね|ne|¿eh? 。', '¡Mira! Qué bonitas están las hojas, ¿eh?'),
    c(
      'Comenta el paisaje',
      [
        L('わあ|waa|¡hala! 、 すごい|sugoi|increíble ！', '¡Hala, increíble!'),
        'yuki',
        L('きょうと|kyouto|Kioto の|no|de あき|aki|otoño は|wa|(tema) さいこう|saikou|lo_mejor です|desu|es 。', 'El otoño en Kioto es lo mejor.'),
      ],
      [
        L('けしき|keshiki|paisaje が|ga|(sujeto) すばらしい|subarashii|maravilloso です|desu|es 。', 'El paisaje es maravilloso.'),
        'yuki',
        L('そう|sou|así です|desu|es ね|ne|¿eh? 。 きて|kite|venir よかった|yokatta|qué_bien 。', '¿Verdad? Qué bien que hayamos venido.'),
      ],
    ),
    q('¿En qué estación del año están?', 'En otoño', 'En primavera', 'En invierno'),
    n('おてら|otera|templo は|wa|(tema) とても|totemo|muy しずか|shizuka|tranquilo です|desu|está 。 とり|tori|pájaros の|no|de こえ|koe|canto だけ|dake|solo です|desu|hay 。', 'El templo está muy tranquilo. Solo se oye a los pájaros.'),
    s('alex', 'ここ|koko|aquí は|wa|(tema) しずか|shizuka|tranquilo です|desu|está ね|ne|¿eh? 。', 'Aquí se está muy tranquilo.'),
    s('yuki', 'はい|hai|sí 。 でも|demo|pero 、 ちょっと|chotto|un_poco さむい|samui|frío です|desu|hace ね|ne|¿eh? 。', 'Sí. Aunque hace un poco de frío, ¿no?'),
    q('¿Qué se oye en el templo?', 'Solo pájaros', 'Música', 'Mucha gente'),
    n('ゆうがた|yuugata|atardecer 、 やま|yama|montaña の|no|de うえ|ue|encima の|no|de そら|sora|cielo が|ga|(sujeto) あかい|akai|rojo です|desu|está 。', 'Al atardecer, el cielo sobre la montaña se vuelve rojo.'),
    q('¿De qué color está el cielo al atardecer?', 'Rojo', 'Azul', 'Blanco'),
    c(
      'Haz una propuesta',
      [
        L('いっしょ|issho|juntos に|ni|(adv.) しゃしん|shashin|foto を|o|(objeto) とりましょう|torimashou|hagamos 。', 'Hagámonos una foto juntos.'),
        'yuki',
        L('いい|ii|buena です|desu|es ね|ne|¿eh? ！ はい|hai|venga 、 チーズ|chiizu|patata ！', '¡Buena idea! ¡Venga, patata!'),
      ],
      [
        L('らいねん|rainen|el_año_que_viene は|wa|(tema) さくら|sakura|cerezos を|o|(objeto) みましょう|mimashou|veamos 。', 'El año que viene vamos a ver los cerezos.'),
        'yuki',
        L('ぜひ|zehi|¡claro! ！ はる|haru|primavera の|no|de きょうと|kyouto|Kioto も|mo|también きれい|kirei|bonito です|desu|es よ|yo|(¡eh!) 。', '¡Claro! Kioto en primavera también es precioso.'),
      ],
    ),
  ],
};

export default story;
