import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u17: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u17-kippu', 'きっぷ|kippu は|wa どこ|doko で|de かえます|kaemasu か|ka', '¿Dónde se compran los billetes?'),
    P('u17-ic', 'アイシー|aishii カード|kaado に|ni チャージ|chaaji したい|shitai です|desu', 'Quiero cargar la tarjeta IC', 'Suica, Pasmo o ICOCA: tarjetas recargables para el tren, el metro, el bus y hasta el konbini.'),
    P('u17-ikura', 'しんじゅく|shinjuku まで|made いくら|ikura です|desu か|ka', '¿Cuánto cuesta hasta Shinjuku?'),
    P('u17-kono', 'この|kono でんしゃ|densha は|wa しぶや|shibuya に|ni とまります|tomarimasu か|ka', '¿Este tren para en Shibuya?'),
    P('u17-nanbansen', 'なんばんせん|nanbansen です|desu か|ka', '¿En qué andén es?', '〜ばんせん es el número de andén: いちばんせん, el andén 1.'),
    P('u17-norikae', 'どこ|doko で|de のりかえ|norikae です|desu か|ka', '¿Dónde hago el transbordo?'),
    P('u17-kaisoku', 'かいそく|kaisoku は|wa とまりません|tomarimasen', 'El rápido no para aquí', 'かくえき para en todas las estaciones; かいそく y きゅうこう se saltan algunas.'),
    P('u17-tsugi', 'つぎ|tsugi は|wa うえの|ueno です|desu', 'La próxima es Ueno', 'Lo anuncian en cada parada: つぎは〜.'),
    P('u17-oriru', 'つぎ|tsugi で|de おります|orimasu', 'Me bajo en la siguiente'),
    P('u17-manin', 'すごく|sugoku こんで|konde います|imasu ね|ne', '¡Qué lleno va!'),
    P('u17-deguchi', 'ひがしぐち|higashiguchi は|wa どちら|dochira です|desu か|ka', '¿Por dónde se va a la salida este?'),
    P('u17-norisugoshita', 'のりすごしました|norisugoshimashita', 'Me he pasado de parada'),
    P('u17-chikatetsu', 'ちかてつ|chikatetsu の|no えき|eki は|wa どこ|doko です|desu か|ka', '¿Dónde está la estación de metro?'),
    P('u17-takushii', 'この|kono じゅうしょ|juusho まで|made おねがいします|onegaishimasu', 'A esta dirección, por favor', 'En taxi: enseña la dirección en el móvil. Y no toques la puerta: se abre y se cierra sola.'),
  ],
  respond: {
    'u17-l1': [
      { context: 'Estás en la estación y no encuentras las máquinas de billetes.', npc: L('なにか|nanika おこまり|okomari です|desu か|ka 。', '¿Necesita ayuda?'), answer: 'u17-kippu', wrong: ['u4-itadakimasu', 'u12-yabai'] },
      { context: 'Tu tarjeta se ha quedado sin saldo.', npc: L('ざんだか|zandaka が|ga たりません|tarimasen 。', 'No tiene saldo suficiente.'), answer: 'u17-ic', wrong: ['u12-ganbatte', 'u4-oishii'] },
    ],
    'u17-l2': [
      { context: 'Quieres ir a Shibuya y no sabes si este tren para allí.', npc: L('まもなく|mamonaku でんしゃ|densha が|ga まいります|mairimasu 。', 'El tren va a efectuar su entrada.'), answer: 'u17-kono', wrong: ['u17-kaisoku', 'u17-ic'] },
      { context: 'Te dicen que el tren sale de otro andén, pero no cuál.', npc: L('ほか|hoka の|no ホーム|hoomu です|desu よ|yo 。', 'Es en otro andén.'), answer: 'u17-nanbansen', wrong: ['u17-kippu', 'u17-kaisoku'] },
    ],
    'u17-l3': [
      { context: 'Una señora quiere salir y te pregunta si tú también bajas. Bajas en la siguiente.', npc: L('つぎ|tsugi 、 おります|orimasu か|ka 。', '¿Se baja en la siguiente?'), answer: 'u17-oriru', wrong: ['u17-manin', 'u17-deguchi'] },
      { context: 'Bajas en una estación enorme y quieres la salida este.', npc: L('なにか|nanika おこまり|okomari です|desu か|ka 。', '¿Necesita ayuda?'), answer: 'u17-deguchi', wrong: ['u17-tsugi', 'u17-manin'] },
    ],
    'u17-l4': [
      { context: 'Te has dormido en el tren y te has pasado tu estación.', npc: L('どう|dou しました|shimashita か|ka 。', '¿Qué le ocurre?'), answer: 'u17-norisugoshita', wrong: ['u17-takushii', 'u17-oriru'] },
      { context: 'Subes a un taxi y enseñas la dirección en el móvil.', npc: L('どちら|dochira まで|made ？', '¿Adónde?'), answer: 'u17-takushii', wrong: ['u17-chikatetsu', 'u17-norisugoshita'] },
    ],
  },
  turns: {
    'u17-c': [
        { npc: L('はい|hai 、 どう|dou しました|shimashita か|ka 。', 'Sí, ¿qué le ocurre?') },
        { me: { answer: 'u17-ic', wrong: ['u17-oriru', 'u17-manin'], hint: 'Tu tarjeta no tiene saldo.' } },
        { npc: L('あちら|achira の|no きかい|kikai で|de できます|dekimasu よ|yo 。', 'Puede hacerlo en esa máquina.') },
        { me: { answer: L('しんじゅく|shinjuku に|ni いきたい|ikitai です|desu 。 なんばんせん|nanbansen です|desu か|ka 。', 'Quiero ir a Shinjuku. ¿Qué andén es?'), wrong: ['u17-norisugoshita', 'u17-tsugi'], phrase: 'u17-nanbansen' } },
        { npc: L('ちゅうおうせん|chuuousen の|no いちばんせん|ichibansen です|desu 。', 'El andén 1, línea Chuo.') },
        { me: { answer: L('わかりました|wakarimashita 。 ありがとう|arigatou ございます|gozaimasu 。', 'Entendido. Muchas gracias.'), wrong: ['u17-norisugoshita', 'u17-kippu'], phrase: 'u1-arigatou' } },
    ],
  },
};

export default text;
