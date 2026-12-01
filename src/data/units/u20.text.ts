import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u20: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u20-fukuro', 'ふくろ|fukuro は|wa ごりよう|goriyou です|desu か|ka', '¿Quiere bolsa?', 'Literalmente, «¿va a usar bolsa?». Desde 2020 las bolsas se cobran (unos 3 o 5 yenes), así que te lo preguntarán siempre.'),
    P('u20-ohashi', 'おはし|ohashi は|wa おつけ|otsuke します|shimasu か|ka', '¿Le pongo palillos?', 'Con la comida te ofrecen palillos, cuchara o tenedor: おはし, スプーン, フォーク.'),
    P('u20-onegai', 'はい|hai 、 おねがいします|onegaishimasu', 'Sí, por favor', 'La respuesta comodín para aceptar lo que te ofrecen.'),
    P('u20-iie', 'いいえ|iie 、 だいじょうぶ|daijoubu です|desu', 'No, gracias (no hace falta)', 'Para rechazar con amabilidad. A menudo basta con だいじょうぶです y un gesto con la mano.'),
    P('u20-atatame', 'こちら|kochira 、 あたためます|atatamemasu か|ka', '¿Se lo caliento?', 'Con los bentos y la comida preparada. El microondas está detrás del mostrador.'),
    P('u20-tennai', 'てんない|tennai で|de おめしあがり|omeshiagari です|desu か|ka', '¿Es para tomar aquí?', 'Lo oirás en cafeterías y restaurantes de comida rápida. Muchos konbini también tienen una barra para comer dentro.'),
    P('u20-mochikaeri', 'おもちかえり|omochikaeri で|de おねがいします|onegaishimasu', 'Para llevar, por favor'),
    P('u20-shoushou', 'しょうしょう|shoushou おまち|omachi ください|kudasai', 'Espere un momento, por favor', 'Mientras calientan la comida o buscan algo. Te pide que esperes en la caja.'),
    P('u20-pointo', 'ポイント|pointo カード|kaado は|wa おもち|omochi です|desu か|ka', '¿Tiene tarjeta de puntos?', 'Te lo preguntan en casi todas las cadenas, aunque seas turista.'),
    P('u20-motteimasen', 'もって|motte いません|imasen', 'No la tengo'),
    P('u20-oshiharai', 'おしはらい|oshiharai は|wa どう|dou されます|saremasu か|ka', '¿Cómo va a pagar?', 'A veces solo te señalan la pantalla para que elijas: efectivo, tarjeta, tarjeta IC o pago con el móvil.'),
    P('u20-genkin', 'げんきん|genkin で|de おねがいします|onegaishimasu', 'En efectivo, por favor'),
    P('u20-oazukari', 'せん|sen えん|en おあずかり|oazukari します|shimasu', 'Recibo 1000 yenes', 'Lo dicen al coger tu billete, para que los dos tengáis clara la cantidad.'),
    P('u20-otsuri', 'にひゃく|nihyaku えん|en の|no おかえし|okaeshi です|desu', 'Aquí tiene 200 yenes de cambio', 'おかえし es lo que te devuelven. Muchas cajas ya sueltan las monedas solas.'),
    P('u20-reshiito', 'レシート|reshiito は|wa けっこう|kekkou です|desu', 'No necesito el tique', 'けっこうです rechaza algo que te ofrecen, más seco que だいじょうぶです.'),
    P('u20-mata', 'また|mata おこし|okoshi ください|kudasai ませ|mase', 'Vuelva pronto', 'La despedida de las tiendas. No hace falta contestar: con un gesto o un «ありがとう» basta.'),
  ],
  respond: {
    'u20-l1': [
      { context: 'Solo compras una bebida y te la llevas en la mano.', npc: 'u20-fukuro', answer: 'u20-iie', wrong: ['u20-onegai', 'u20-ohashi'] },
      { context: 'Te llevas unos fideos fríos para comer en el parque y no tienes palillos.', npc: 'u20-ohashi', answer: 'u20-onegai', wrong: ['u20-iie', 'u20-fukuro'] },
    ],
    'u20-l2': [
      { context: 'Has comprado un bento y te lo vas a comer ahora en el hotel.', npc: 'u20-atatame', answer: 'u20-onegai', wrong: ['u20-mochikaeri', 'u20-shoushou'] },
      { context: 'Pides un café para tomártelo por el camino.', npc: 'u20-tennai', answer: 'u20-mochikaeri', wrong: ['u20-onegai', 'u20-atatame'] },
    ],
    'u20-l3': [
      { context: 'No tienes tarjeta de puntos de esta cadena.', npc: 'u20-pointo', answer: 'u20-motteimasen', wrong: ['u20-genkin', 'u20-onegai'] },
      { context: 'Llevas billetes en la cartera.', npc: 'u20-oshiharai', answer: 'u20-genkin', wrong: ['u20-motteimasen', 'u20-mochikaeri'] },
    ],
    'u20-l4': [
      { context: 'Te dan el cambio y te ofrecen el tique, pero no lo quieres.', npc: L('レシート|reshiito は|wa ごりよう|goriyou です|desu か|ka 。', '¿Quiere el tique?'), answer: 'u20-reshiito', wrong: ['u20-genkin', 'u20-mochikaeri'] },
      { context: 'El dependiente te devuelve el cambio.', npc: 'u20-otsuri', answer: 'u1-arigatou', wrong: ['u20-oazukari', 'u20-mata'] },
    ],
  },
  turns: {
    'u20-c': [
      { npc: L('いらっしゃいませ|irasshaimase 。 ポイント|pointo カード|kaado は|wa おもち|omochi です|desu か|ka 。', 'Buenas noches. ¿Tiene tarjeta de puntos?') },
      { me: { answer: 'u20-motteimasen', wrong: ['u20-genkin', 'u20-mata'], hint: 'No tienes tarjeta de puntos.' } },
      { npc: 'u20-atatame' },
      { me: { answer: 'u20-onegai', wrong: ['u20-reshiito', 'u20-motteimasen'], hint: 'Quieres la cena caliente.' } },
      { npc: L('しょうしょう|shoushou おまち|omachi ください|kudasai 。 … おはし|ohashi は|wa おつけ|otsuke します|shimasu か|ka 。', 'Espere un momento, por favor. … ¿Le pongo palillos?') },
      { me: { answer: 'u20-iie', wrong: ['u20-mochikaeri', 'u20-oshiharai'], hint: 'En el hotel tienes palillos.' } },
      { npc: 'u20-fukuro' },
      { me: { answer: 'u19-fukuro', wrong: ['u20-shoushou', 'u20-otsuri'], hint: 'Llevas tu propia bolsa.' } },
      { npc: L('はっぴゃく|happyaku えん|en です|desu 。 おしはらい|oshiharai は|wa どう|dou されます|saremasu か|ka 。', 'Son 800 yenes. ¿Cómo va a pagar?') },
      { me: { answer: 'u20-genkin', wrong: ['u20-motteimasen', 'u20-tennai'], hint: 'Pagas con un billete de 1000 yenes.' } },
      { npc: L('せん|sen えん|en おあずかり|oazukari します|shimasu 。 にひゃく|nihyaku えん|en の|no おかえし|okaeshi です|desu 。 レシート|reshiito は|wa ？', 'Recibo 1000 yenes. Aquí tiene 200 de cambio. ¿El tique?') },
      { me: { answer: 'u20-reshiito', wrong: ['u20-onegai', 'u20-oazukari'], hint: 'No quieres el tique.' } },
      { npc: L('ありがとう|arigatou ございました|gozaimashita 。 また|mata おこし|okoshi ください|kudasai ませ|mase 。', 'Muchas gracias. Vuelva pronto.') },
      { me: { answer: 'u1-arigatou', wrong: ['u20-fukuro', 'u20-pointo'], hint: 'Despídete dando las gracias.' } },
    ],
  },
};

export default text;
