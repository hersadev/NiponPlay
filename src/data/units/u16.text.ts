import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u16: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u16-nanmeisama', 'なんめいさま|nanmeisama です|desu か|ka', '¿Cuántas personas son?', 'Lo que pregunta el camarero al entrar. Se responde con 〜にん: ふたり, さんにん…'),
    P('u16-yonin', 'よにん|yonin です|desu', 'Somos cuatro', 'Ojo: cuatro personas es よにん, no よんにん.'),
    P('u16-toriaezu', 'とりあえず|toriaezu ビール|biiru 、 よっつ|yottsu', 'De momento, cuatro cervezas', 'とりあえず (de momento) es la frase con la que empieza casi cualquier noche de izakaya. En Japón se puede beber alcohol desde los 20 años.'),
    P('u16-uuroncha', 'ウーロンちゃ|uuroncha を|o ください|kudasai', 'Un té oolong, por favor', 'Si no bebes alcohol, el té oolong es lo más pedido.'),
    P('u16-kanpai', 'かんぱい|kanpai ！', '¡Salud!', 'Nadie bebe antes del かんぱい. Y lo educado es servir la bebida a los demás, no a ti mismo.'),
    P('u16-osusume', 'おすすめ|osusume は|wa なん|nan です|desu か|ka', '¿Qué nos recomienda?'),
    P('u16-yakitori', 'やきとり|yakitori を|o ふたつ|futatsu おねがいします|onegaishimasu', 'Dos de yakitori, por favor', 'やきとり son brochetas de pollo a la brasa.'),
    P('u16-meccha', 'これ|kore 、 めっちゃ|meccha おいしい|oishii', '¡Esto está buenísimo!', 'めっちゃ (muy) es coloquial; viene de Kansai, pero ya se oye en todo Japón.'),
    P('u16-okaikei', 'おかいけい|okaikei おねがいします|onegaishimasu', 'La cuenta, por favor', 'También se puede cruzar los índices en forma de ✕ mirando al camarero.'),
    P('u16-warikan', 'わりかん|warikan で|de いい|ii ？', '¿Pagamos a partes iguales?', 'わりかん es dividir la cuenta entre todos. Entre amigos es lo normal.'),
    P('u16-hitori', 'ひとり|hitori さんぜん|sanzen えん|en です|desu', 'Son 3000 yenes por persona'),
    P('u16-ogoru', 'きょう|kyou は|wa おごる|ogoru よ|yo', 'Hoy invito yo', 'おごる es pagar por otro. Si te invitan, se dice ごちそうさまです.'),
    P('u16-nijikai', 'にじかい|nijikai 、 いく|iku ？', '¿Vienes a la segunda ronda?', 'にじかい es el segundo sitio de la noche; muchas veces, un karaoke.'),
    P('u16-shuuden', 'しゅうでん|shuuden 、 なんじ|nanji ？', '¿A qué hora sale el último tren?', 'Perder el しゅうでん (último tren, hacia medianoche) significa taxi caro o esperar al primero de la mañana.'),
    P('u16-yotta', 'ちょっと|chotto よった|yotta', 'Se me ha subido un poco'),
    P('u16-sorosoro', 'そろそろ|sorosoro かえる|kaeru ね|ne', 'Me voy yendo ya', 'そろそろ (ya va siendo hora) es la forma suave de anunciar que te vas.'),
  ],
  respond: {
    'u16-l1': [
      { context: 'Entráis cuatro amigos en un izakaya.', npc: 'u16-nanmeisama', answer: 'u16-yonin', wrong: ['u16-toriaezu', 'u16-uuroncha'] },
      { context: 'No bebes alcohol.', npc: L('おのみもの|onomimono は|wa ？', '¿Qué van a beber?'), answer: 'u16-uuroncha', wrong: ['u16-toriaezu', 'u16-yonin'] },
    ],
    'u16-l2': [
      { context: 'Han llegado las bebidas y todos levantan el vaso.', npc: L('じゃあ|jaa 、 みんな|minna 、 おつかれ|otsukare ！', 'Bueno, ¡buen trabajo, todos!'), answer: 'u16-kanpai', wrong: ['u16-osusume', 'u16-yakitori'] },
      { context: 'No sabes qué pedir.', npc: L('ごちゅうもん|gochuumon は|wa ？', '¿Qué van a pedir?'), answer: 'u16-osusume', wrong: ['u16-kanpai', 'u16-meccha'] },
    ],
    'u16-l3': [
      { context: 'Habéis terminado y el camarero pasa por la mesa.', npc: L('ほか|hoka に|ni なにか|nanika ？', '¿Algo más?'), answer: 'u16-okaikei', wrong: ['u16-ogoru', 'u16-hitori'] },
      { context: 'Es el cumpleaños de tu amigo y quieres pagar tú.', npc: 'u16-warikan', answer: 'u16-ogoru', wrong: ['u16-okaikei', 'u16-hitori'] },
    ],
    'u16-l4': [
      { context: 'Te lo estás pasando genial y quieres seguir.', npc: 'u16-nijikai', answer: 'u12-iiyo', wrong: ['u16-sorosoro', 'u16-yotta'] },
      { context: 'Es casi medianoche y no quieres perder el último tren.', npc: L('もう|mou いっけん|ikken いこう|ikou よ|yo ！', '¡Vamos a otro sitio más!'), answer: 'u16-sorosoro', wrong: ['u16-nijikai', 'u16-kanpai'] },
    ],
  },
  turns: {
    'u16-c': [
        { npc: L('いらっしゃいませ|irasshaimase ！ なんめいさま|nanmeisama です|desu か|ka 。', '¡Bienvenidos! ¿Cuántos son?') },
        { me: { answer: 'u16-yonin', wrong: ['u16-kanpai', 'u16-okaikei'], hint: 'Vais cuatro.' } },
        { npc: L('こちら|kochira へ|e どうぞ|douzo 。 おのみもの|onomimono は|wa ？', 'Por aquí. ¿Qué van a beber?') },
        { me: { answer: 'u16-toriaezu', wrong: ['u16-shuuden', 'u16-nijikai'] } },
        { npc: L('はい|hai 、 よろこんで|yorokonde ！', '¡Marchando!') },
        { me: { answer: 'u16-osusume', wrong: ['u16-warikan', 'u16-yotta'], hint: 'Pregunta qué te recomiendan.' } },
        { npc: L('やきとり|yakitori が|ga おすすめ|osusume です|desu 。', 'Le recomiendo el yakitori.') },
        { me: { answer: 'u16-yakitori', wrong: ['u16-okaikei', 'u16-ogoru'] } },
        { npc: L('ほか|hoka に|ni なにか|nanika ？', '¿Algo más?') },
        { me: { answer: 'u16-okaikei', wrong: ['u16-kanpai', 'u16-toriaezu'], hint: 'Ya habéis terminado.' } },
    ],
  },
};

export default text;
