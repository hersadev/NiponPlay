import { n, s, q, c, NARRADOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El paraguas equivocado */
const story: StoryContent = {
  cast: { narrador: NARRADOR, alex: ALEX, mori: { name: 'Sra. Mori', avatar: '👩', voice: 'f' } },
  steps: [
    n('あめ|ame|lluvia の|no|de ひ|hi|día です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) コンビニ|konbini|tienda_24_horas に|ni|en います|imasu|está 。', 'Es un día de lluvia. Alex está en una tienda 24 horas.'),
    n('かいもの|kaimono|compra の|no|de あと|ato|después 、 かさ|kasa|paraguas を|o|(objeto) とって|totte|coge 、 そと|soto|fuera に|ni|a でます|demasu|sale 。', 'Después de comprar, coge un paraguas y sale.'),
    s('mori', 'あの|ano|oiga 、 すみません|sumimasen|perdone ！ それ|sore|eso 、 わたし|watashi|mi の|no|de かさ|kasa|paraguas です|desu|es ！', '¡Oiga, perdone! ¡Ese es mi paraguas!'),
    q('¿Qué ha pasado?', 'Alex se ha llevado el paraguas de otra persona', 'Alex ha perdido la cartera', 'La tienda está cerrada'),
    n('アレックス|arekkusu|Alex の|no|de かさ|kasa|paraguas は|wa|(tema) あおい|aoi|azul です|desu|es 。 この|kono|este かさ|kasa|paraguas も|mo|también あおい|aoi|azul です|desu|es 。', 'El paraguas de Alex es azul. Este paraguas también es azul.'),
    c(
      'Discúlpate',
      [
        L('あ|a|ay 、 ほんとう|hontou|verdad に|ni|de すみません|sumimasen|perdón でした|deshita|(pasado) ！', '¡Ay, de verdad, lo siento mucho!'),
        'mori',
        L('いいえ|iie|no 、 だいじょうぶ|daijoubu|no_pasa_nada です|desu|(es) よ|yo|(¡eh!) 。', 'No, no pasa nada.'),
      ],
      [
        L('ごめんなさい|gomennasai|lo_siento ！ わたし|watashi|mi の|no|de せい|sei|culpa です|desu|es 。', '¡Lo siento! Ha sido culpa mía.'),
        'mori',
        L('きに|kini|preocupar しないで|shinaide|no ください|kudasai|por_favor 。', 'No te preocupes.'),
      ],
    ),
    s('mori', 'おなじ|onaji|mismo いろ|iro|color です|desu|es から|kara|porque ね|ne|¿eh? 。', 'Es que son del mismo color.'),
    q('¿Por qué se ha confundido Alex?', 'Los dos paraguas son azules', 'Estaba muy oscuro', 'Tenía mucha prisa'),
    n('アレックス|arekkusu|Alex の|no|de かさ|kasa|paraguas は|wa|(tema) みせ|mise|tienda の|no|de なか|naka|dentro に|ni|en ありました|arimashita|estaba 。', 'El paraguas de Alex estaba dentro de la tienda.'),
    s('alex', 'これから|korekara|a_partir_de_ahora き|ki|atención を|o|(objeto) つけます|tsukemasu|pondré 。', 'A partir de ahora tendré cuidado.'),
    s('mori', 'ふふ|fufu|jeje 。 じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'Jeje. Bueno, ¡hasta luego!'),
    q('¿Dónde estaba el paraguas de Alex?', 'Dentro de la tienda', 'En casa', 'En el tren'),
  ],
};

export default story;
