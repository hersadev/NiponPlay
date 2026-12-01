import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Un sábado en Akihabara */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, tenin: { name: 'Dependiente', avatar: '🧑‍💼', voice: 'm' }, haru: { name: 'Haru', avatar: '🧝‍♀️', voice: 'f' } },
  steps: [
    n('どようび|doyoubi|sábado です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) アキバ|akiba|Akihabara に|ni|en います|imasu|está 。', 'Es sábado. Alex está en Akihabara.'),
    n('みせ|mise|tienda に|ni|en フィギュア|figyua|figuras が|ga|(sujeto) たくさん|takusan|muchas あります|arimasu|hay 。', 'En la tienda hay muchísimas figuras.'),
    s('tenin', 'いらっしゃいませ|irasshaimase|bienvenido 。', '¡Bienvenido!'),
    c(
      'Pregunta por la edición limitada',
      [
        L('げんていばん|genteiban|edición_limitada は|wa|(tema) あります|arimasu|hay か|ka|(pregunta) 。', '¿Tenéis la edición limitada?'),
        'tenin',
        L('すみません|sumimasen|lo_siento 、 もう|mou|ya うりきれ|urikire|agotada です|desu|está 。', 'Lo siento, ya se ha agotado.'),
      ],
      [
        L('あの|ano|oiga 、 げんていばん|genteiban|edición_limitada は|wa|(tema) ？', 'Oiga, ¿y la edición limitada?'),
        'tenin',
        L('もうしわけ|moushiwake|disculpe ありません|arimasen|(mucho) 。 うりきれ|urikire|agotada です|desu|está 。', 'Lo siento muchísimo. Está agotada.'),
      ],
    ),
    q('¿Qué pasa con la edición limitada?', 'Se ha agotado', 'Cuesta 500 yenes', 'Llega mañana'),
    s('tenin', 'でも|demo|pero 、 この|kono|esta フィギュア|figyua|figura は|wa|(tema) どう|dou|qué_tal です|desu|está か|ka|(pregunta) 。', 'Pero, ¿qué le parece esta figura?'),
    s('alex', 'わあ|waa|¡hala! 、 わたし|watashi|mi の|no|de おし|oshi|favorito です|desu|es ！ いくら|ikura|cuánto です|desu|es か|ka|(pregunta) 。', '¡Hala, es mi personaje favorito! ¿Cuánto cuesta?'),
    s('tenin', 'さんぜん|sanzen|tres_mil えん|en|yenes です|desu|son 。', 'Son 3000 yenes.'),
    q('¿Cuánto cuesta la figura?', '3000 yenes', '500 yenes', '1000 yenes'),
    n('みせ|mise|tienda の|no|de そと|soto|fuera に|ni|en コスプレ|kosupure|cosplay の|no|de ひと|hito|persona が|ga|(sujeto) います|imasu|hay 。', 'A la salida de la tienda hay una chica haciendo cosplay.'),
    s('haru', 'あ|a|ah 、 その|sono|esa フィギュア|figyua|figura 、 わたし|watashi|yo も|mo|también すき|suki|gusta です|desu|(es) ！', '¡Anda, esa figura! A mí también me gusta.'),
    c(
      'Di algo a la cosplayer',
      [
        L('しゃしん|shashin|foto を|o|(objeto) とっても|tottemo|hacer いい|ii|bien です|desu|está か|ka|(pregunta) 。', '¿Puedo hacerte una foto?'),
        'haru',
        L('はい|hai|sí 、 いい|ii|bien です|desu|está よ|yo|(¡eh!) ！', '¡Sí, claro!'),
      ],
      [
        L('コスプレ|kosupure|cosplay 、 すごい|sugoi|increíble です|desu|es ね|ne|¿eh? ！', '¡Qué cosplay tan increíble!'),
        'haru',
        L('ありがとう|arigatou|gracias ！ いっしょ|issho|juntos に|ni|(adv.) しゃしん|shashin|foto を|o|(objeto) とりましょう|torimashou|hagamos 。', '¡Gracias! Hagámonos una foto juntos.'),
      ],
    ),
    q('¿Qué tienen en común Alex y Haru?', 'A los dos les gusta la misma figura', 'Los dos trabajan en la tienda', 'Los dos son de España'),
    n('アレックス|arekkusu|Alex の|no|de どようび|doyoubi|sábado は|wa|(tema) さいこう|saikou|genial です|desu|es 。', 'El sábado de Alex ha sido genial.'),
  ],
};

export default story;
