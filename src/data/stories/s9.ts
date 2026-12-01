import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Una noche en el ryokan */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, sato: { name: 'Sr. Sato', avatar: '🧑‍💼', voice: 'm' } },
  steps: [
    n('よる|yoru|noche の|no|de くじ|kuji|nueve です|desu|son 。 アレックス|arekkusu|Alex は|wa|(tema) りょかん|ryokan|posada に|ni|en います|imasu|está 。', 'Son las nueve de la noche. Alex está en un ryokan.'),
    n('へや|heya|habitación は|wa|(tema) ひろい|hiroi|amplia です|desu|es 。 でも|demo|pero 、 とても|totemo|mucho あつい|atsui|calor です|desu|hace 。', 'La habitación es amplia. Pero hace mucho calor.'),
    s('alex', 'あれ|are|¿eh? ？ エアコン|eakon|aire_acondicionado が|ga|(sujeto) つきません|tsukimasen|no_se_enciende 。', '¿Eh? El aire acondicionado no se enciende.'),
    q('¿Qué problema tiene la habitación?', 'El aire acondicionado no se enciende', 'No hay toallas', 'No tiene wifi'),
    n('アレックス|arekkusu|Alex は|wa|(tema) フロント|furonto|recepción に|ni|a でんわ|denwa|llamada を|o|(objeto) します|shimasu|hace 。', 'Alex llama a recepción.'),
    s('sato', 'はい|hai|sí 、 フロント|furonto|recepción です|desu|es 。', 'Recepción, dígame.'),
    c(
      'Explica el problema',
      [
        L('エアコン|eakon|aire_acondicionado が|ga|(sujeto) つきません|tsukimasen|no_se_enciende 。', 'El aire acondicionado no se enciende.'),
        'sato',
        L('もうしわけ|moushiwake|disculpe ありません|arimasen|(mucho) 。 すぐ|sugu|enseguida いきます|ikimasu|voy 。', 'Lo siento muchísimo. Enseguida voy.'),
      ],
      [
        L('すみません|sumimasen|perdone 、 へや|heya|habitación が|ga|(sujeto) あつい|atsui|calurosa です|desu|está 。', 'Perdone, hace mucho calor en la habitación.'),
        'sato',
        L('わかりました|wakarimashita|entendido 。 すぐ|sugu|enseguida いきます|ikimasu|voy 。', 'Entendido. Enseguida voy.'),
      ],
    ),
    n('さとう|satou|Sato さん|san|(sr.) が|ga|(sujeto) きます|kimasu|viene 。 リモコン|rimokon|mando の|no|de でんち|denchi|pilas を|o|(objeto) かえます|kaemasu|cambia 。', 'Viene el señor Sato. Cambia las pilas del mando.'),
    s('sato', 'これ|kore|esto で|de|con だいじょうぶ|daijoubu|bien です|desu|está 。', 'Con esto ya está.'),
    q('¿Cómo lo arregla el señor Sato?', 'Cambia las pilas del mando', 'Le da otra habitación', 'Abre la ventana'),
    s('alex', 'ありがとう|arigatou|gracias ございます|gozaimasu|(cortesía) 。 あの|ano|oiga 、 おんせん|onsen|baños_termales は|wa|(tema) なんじ|nanji|qué_hora まで|made|hasta です|desu|es か|ka|(pregunta) 。', 'Muchas gracias. Oiga, ¿hasta qué hora abren los baños termales?'),
    s('sato', 'じゅうにじ|juuniji|las_doce まで|made|hasta です|desu|es 。 タオル|taoru|toallas は|wa|(tema) へや|heya|habitación に|ni|en あります|arimasu|hay 。', 'Hasta las doce. Las toallas están en la habitación.'),
    q('¿Hasta qué hora están abiertos los baños termales?', 'Hasta las doce', 'Hasta las nueve', 'Hasta las once'),
    c(
      'Despídete',
      [L('おやすみ|oyasumi|buenas_noches なさい|nasai|(cortesía) 。', 'Buenas noches.'), 'sato', L('ごゆっくり|goyukkuri|tranquilamente どうぞ|douzo|descanse 。', 'Que descanse.')],
      [L('ほんとう|hontou|verdad に|ni|de ありがとう|arigatou|gracias ございます|gozaimasu|(cortesía) 。', 'De verdad, muchas gracias.'), 'sato', L('いいえ|iie|no_hay_de_qué 。 おやすみ|oyasumi|buenas_noches なさい|nasai|(cortesía) 。', 'No hay de qué. Buenas noches.')],
    ),
  ],
};

export default story;
