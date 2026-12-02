import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u22: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u22-hitori', 'ひとり|hitori です|desu', 'Vengo solo/a', 'La respuesta a なんめいさまですか. Dos personas es ふたり; de tres en adelante, 〜にん.'),
    P('u22-shokken', 'しょっけん|shokken は|wa どこ|doko で|de かいます|kaimasu か|ka', '¿Dónde se saca el ticket?', 'En muchos locales de ramen, curry o gyudon se paga antes, en una máquina (しょっけんき) junto a la puerta, y el ticket se le da al cocinero.'),
    P('u22-tsukaikata', 'つかいかた|tsukaikata を|o おしえて|oshiete ください|kudasai', '¿Me enseña cómo se usa?', 'Verbo + かた = «la forma de…»: つかいかた (cómo se usa), たべかた (cómo se come).'),
    P('u22-osusume', 'おすすめ|osusume は|wa どれ|dore です|desu か|ka', '¿Cuál me recomienda?', 'どれ es «¿cuál?» entre varias cosas: perfecto delante de una máquina llena de botones. El primer botón arriba a la izquierda suele ser el plato estrella.'),
    P('u22-katame', 'めん|men は|wa かため|katame で|de おねがいします|onegaishimasu', 'Los fideos duros, por favor', 'Al darle el ticket te pueden preguntar cómo quieres los fideos: かため (duros), ふつう (normales) o やわらかめ (blandos).'),
    P('u22-oomori', 'おおもり|oomori に|ni できます|dekimasu か|ka', '¿Puede ser de ración grande?', 'おおもり es la ración grande, y a veces no cuesta más. La normal es なみもり.'),
    P('u22-futsuu', 'ぜんぶ|zenbu ふつう|futsuu で|de おねがいします|onegaishimasu', 'Todo normal, por favor', 'En algunas cadenas eliges la dureza de los fideos, la grasa y lo fuerte de la sopa. Si dudas, ぜんぶ ふつう.'),
    P('u22-kaedama', 'かえだま|kaedama おねがいします|onegaishimasu', 'Otra ración de fideos, por favor', 'En el ramen de Fukuoka, cuando te acabas los fideos puedes pedir más para la misma sopa. Por eso las raciones son pequeñas.'),
    P('u22-taberaremasen', 'ぶたにく|butaniku が|ga たべられません|taberaremasen', 'No puedo comer cerdo', '〜が たべられません vale para todo: alergia, religión o salud. Cambia la palabra: にく (carne), さかな (pescado), たまご (huevo).'),
    P('u22-bejitarian', 'わたし|watashi は|wa ベジタリアン|bejitarian です|desu', 'Soy vegetariano/a', 'Ojo: muchos caldos llevan carne o pescado (la だし suele ser de bonito), aunque el plato no lo parezca.'),
    P('u22-haitte', 'これ|kore に|ni にく|niku は|wa はいって|haitte います|imasu か|ka', '¿Esto lleva carne?', '〜は はいって いますか: «¿lleva…?». Literalmente, «¿está metido dentro?».'),
    P('u22-arerugii', 'えび|ebi アレルギー|arerugii が|ga あります|arimasu', 'Tengo alergia a las gambas', 'Muchas cadenas tienen una tabla de alérgenos (アレルギーひょう): pídela. Llévalo también escrito en japonés en el móvil.'),
    P('u22-nuki', 'ねぎ|negi ぬき|nuki で|de おねがいします|onegaishimasu', 'Sin cebolleta, por favor', '〜ぬき quita un ingrediente: わさびぬき (sin wasabi), こおりぬき (sin hielo).'),
    P('u22-onaji', 'おなじ|onaji もの|mono を|o ください|kudasai', 'Lo mismo, por favor', 'Para pedir lo que ha pedido otro, o lo que ves en la mesa de al lado.'),
    P('u22-torizara', 'とりざら|torizara を|o ください|kudasai', 'Unos platos para compartir, por favor', 'とりざら son los platitos para servirse cada uno de los platos que se ponen en el centro.'),
    P('u22-betsubetsu', 'べつべつ|betsubetsu で|de おねがいします|onegaishimasu', 'Por separado, por favor', 'Para que cada uno pague lo suyo. Algunos sitios no lo aceptan y es mejor pagar todo junto y luego hacer わりかん.'),
  ],
  respond: {
    'u22-l1': [
      { context: 'Entras sin nadie más en un local de ramen.', npc: 'u16-nanmeisama', answer: 'u22-hitori', wrong: ['u16-yonin', 'u22-osusume'] },
      { context: 'Te sientas y el cocinero te pide el ticket, pero no lo has sacado.', npc: L('しょっけん|shokken を|o おねがいします|onegaishimasu 。', 'El ticket, por favor.'), answer: 'u22-shokken', wrong: ['u22-osusume', 'u22-hitori'] },
      { context: 'Delante de la máquina hay cuarenta botones y no sabes cuál pulsar.', npc: 'u4-irasshaimase', answer: 'u22-osusume', wrong: ['u22-hitori', 'u16-okaikei'] },
    ],
    'u22-l2': [
      { context: 'Te gustan los fideos al dente.', npc: L('めん|men の|no かたさ|katasa は|wa ？', '¿Cómo quiere los fideos?'), answer: 'u22-katame', wrong: ['u22-oomori', 'u22-kaedama'] },
      { context: 'Tienes muchísima hambre.', npc: L('ごちゅうもん|gochuumon は|wa ？', '¿Qué va a pedir?'), answer: 'u22-oomori', wrong: ['u22-futsuu', 'u22-kaedama'] },
      { context: 'Te has acabado los fideos, pero aún queda mucha sopa.', npc: L('ほか|hoka に|ni なにか|nanika ？', '¿Algo más?'), answer: 'u22-kaedama', wrong: ['u22-oomori', 'u22-katame'] },
    ],
    'u22-l3': [
      { context: 'Por tu religión no comes cerdo.', npc: L('なにか|nanika たべられない|taberarenai もの|mono は|wa あります|arimasu か|ka 。', '¿Hay algo que no pueda comer?'), answer: 'u22-taberaremasen', wrong: ['u22-haitte', 'u22-katame'] },
      { context: 'No comes carne y la sopa del día tiene muy buena pinta.', npc: L('こちら|kochira 、 きょう|kyou の|no スープ|suupu です|desu 。', 'Esta es la sopa del día.'), answer: 'u22-haitte', wrong: ['u22-arerugii', 'u22-kaedama'] },
      { context: 'Las gambas te dan reacción.', npc: L('アレルギー|arerugii は|wa あります|arimasu か|ka 。', '¿Tiene alguna alergia?'), answer: 'u22-arerugii', wrong: ['u18-arerugii', 'u22-bejitarian'] },
    ],
    'u22-l4': [
      { context: 'No te gusta la cebolleta y el ramen lleva un montón.', npc: L('トッピング|toppingu は|wa どう|dou します|shimasu か|ka 。', '¿Cómo lo quiere?'), answer: 'u22-nuki', wrong: ['u22-torizara', 'u22-onaji'] },
      { context: 'Lo que ha pedido tu amiga tiene muy buena pinta.', npc: L('わたし|watashi は|wa カレー|karee 。', 'Yo, curry.'), answer: 'u22-onaji', wrong: ['u22-betsubetsu', 'u22-torizara'] },
      { context: 'Cada uno quiere pagar lo suyo.', npc: L('おかいけい|okaikei は|wa ごいっしょ|goissho です|desu か|ka 。', '¿Les cobro todo junto?'), answer: 'u22-betsubetsu', wrong: ['u16-ogoru', 'u22-onaji'] },
    ],
  },
  turns: {
    'u22-c': [
      { npc: L('いらっしゃいませ|irasshaimase ！ なんめいさま|nanmeisama です|desu か|ka 。', '¡Bienvenidos! ¿Cuántos son?') },
      { me: { answer: 'u22-hitori', wrong: ['u16-yonin', 'u22-futsuu'], hint: 'Vas sin nadie más.' } },
      { npc: L('さき|saki に|ni しょっけん|shokken を|o おねがいします|onegaishimasu 。', 'Primero saque el ticket, por favor.') },
      { me: { answer: 'u22-tsukaikata', wrong: ['u22-kaedama', 'u22-betsubetsu'], hint: 'Nunca has usado una máquina de tickets.' } },
      { npc: L('ここ|koko に|ni おかね|okane を|o いれて|irete 、 ボタン|botan を|o おして|oshite ください|kudasai 。', 'Meta aquí el dinero y pulse el botón.') },
      { me: { answer: 'u22-taberaremasen', wrong: ['u22-oomori', 'u22-onaji'], hint: 'Casi todos los botones dicen とんこつ, y tú no comes cerdo.' } },
      { npc: L('とんこつ|tonkotsu は|wa ぶた|buta の|no スープ|suupu です|desu 。 しお|shio ラーメン|raamen は|wa だいじょうぶ|daijoubu です|desu よ|yo 。', 'El tonkotsu es caldo de cerdo. El ramen de sal sí puede tomarlo.') },
      { me: { answer: L('チャーシュー|chaashuu ぬき|nuki で|de おねがいします|onegaishimasu 。', 'Sin chashu, por favor.'), wrong: ['u22-kaedama', 'u22-torizara'], hint: 'El ramen lleva チャーシュー, cerdo asado.', phrase: 'u22-nuki' } },
      { npc: L('かしこまりました|kashikomarimashita 。 めん|men の|no かたさ|katasa は|wa ？', 'Entendido. ¿Cómo quiere los fideos?') },
      { me: { answer: 'u22-katame', wrong: ['u22-betsubetsu', 'u22-arerugii'], hint: 'Te gustan duros.' } },
      { npc: L('おまちどおさま|omachidoosama 。', 'Aquí tiene, perdone la espera.') },
      { me: { answer: 'u4-itadakimasu', wrong: ['u4-gochisousama', 'u22-nuki'] } },
      { npc: L('どう|dou です|desu か|ka 。', '¿Qué tal está?') },
      { me: { answer: 'u22-kaedama', wrong: ['u22-shokken', 'u22-bejitarian'], hint: 'Está buenísimo: te has acabado los fideos y aún queda sopa.' } },
      { npc: L('はい|hai 、 かえだま|kaedama いっちょう|icchou ！', '¡Marchando otra de fideos!') },
      { me: { answer: 'u4-gochisousama', wrong: ['u4-itadakimasu', 'u22-osusume'], hint: 'Has terminado y te vas.' } },
    ],
  },
};

export default text;
