import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u23: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u23-saifu', 'さいふ|saifu を|o なくしました|nakushimashita', 'He perdido la cartera', 'なくしました: no sabes dónde está. En Japón se devuelve casi todo, así que merece la pena preguntar.'),
    P('u23-kasa', 'でんしゃ|densha に|ni かさ|kasa を|o わすれました|wasuremashita', 'Me he dejado el paraguas en el tren', 'わすれました: sabes dónde lo has dejado. Las estaciones guardan lo que se encuentra en los trenes: pregunta en la ventanilla.'),
    P('u23-kouban', 'こうばん|kouban は|wa どこ|doko です|desu か|ka', '¿Dónde hay un puesto de policía?', 'El こうばん (交番) es un puesto de policía de barrio. Ahí se llevan los objetos perdidos, y también te indican el camino.'),
    P('u23-kuroi', 'くろい|kuroi さいふ|saifu です|desu', 'Es una cartera negra', 'Te preguntarán どんな…ですか (¿cómo es?). Color + objeto: しろい (blanco), あかい (rojo), あおい (azul).'),
    P('u23-okurete', 'でんしゃ|densha が|ga おくれて|okurete います|imasu', 'El tren va con retraso', 'En las pantallas verás ちえん (遅延). Si llegas tarde al trabajo o a clase, la estación te da un justificante: ちえんしょうめいしょ.'),
    P('u23-unkyuu', 'この|kono でんしゃ|densha は|wa うんきゅう|unkyuu です|desu か|ka', '¿Este tren está cancelado?', 'うんきゅう (運休) es que hoy no circula. Si pone みあわせ (見合わせ), está parado de momento y volverá a salir.'),
    P('u23-itsugoro', 'いつごろ|itsugoro うごきます|ugokimasu か|ka', '¿Cuándo volverá a funcionar?', 'ごろ es «hacia, más o menos»: いつごろ, «¿hacia cuándo?». うごきます es «moverse» o «funcionar».'),
    P('u23-hoka', 'ほか|hoka の|no いきかた|ikikata は|wa あります|arimasu か|ka', '¿Hay otra forma de llegar?', 'Verbo + かた = «la forma de…»: いきかた, cómo ir. Muchas veces hay otra línea o un autobús.'),
    P('u23-jishin', 'じしん|jishin です|desu か|ka', '¿Es un terremoto?', 'じしん (地震). En Japón tiembla a menudo y casi siempre es poca cosa. El móvil pita con fuerza unos segundos antes de los fuertes.'),
    P('u23-mamotte', 'あたま|atama を|o まもって|mamotte ください|kudasai', 'Protéjanse la cabeza', 'Lo oirás por megafonía mientras tiembla. Métete debajo de una mesa y aléjate de las ventanas. No salgas corriendo a la calle.'),
    P('u23-takai', 'たかい|takai ところ|tokoro に|ni にげて|nigete ください|kudasai', 'Huyan a un lugar alto', 'El aviso de つなみ (tsunami). Si estás cerca del mar, sube a una colina o a un edificio alto sin esperar a ver el agua.'),
    P('u23-hinanjo', 'ひなんじょ|hinanjo は|wa どこ|doko です|desu か|ka', '¿Dónde está el refugio?', 'ひなんじょ (避難所) suele ser un colegio o un polideportivo. En la calle hay carteles verdes que indican el camino.'),
    P('u23-daijoubu', 'わたし|watashi は|wa だいじょうぶ|daijoubu です|desu', 'Yo estoy bien', 'Para tranquilizar a quien te pregunta. Si te has hecho daño: けがを しました.'),
    P('u23-juuden', 'じゅうでん|juuden できる|dekiru ところ|tokoro は|wa あります|arimasu か|ka', '¿Hay algún sitio donde cargar el móvil?', 'Tras un terremoto, el móvil es tu mapa, tu traductor y tu forma de avisar. Los refugios y muchas tiendas dejan cargarlo.'),
    P('u23-kazoku', 'かぞく|kazoku に|ni れんらく|renraku したい|shitai です|desu', 'Quiero avisar a mi familia', 'したい です = «quiero hacer». Tras un terremoto fuerte, muchas operadoras abren wifi gratis: 00000JAPAN.'),
    P('u23-dousureba', 'どう|dou すれば|sureba いい|ii です|desu か|ka', '¿Qué tengo que hacer?', 'Sirve para cualquier apuro: un formulario, una máquina o una emergencia. La respuesta suele ser 〜て ください.'),
  ],
  respond: {
    'u23-l1': [
      { context: 'Al salir del metro te das cuenta de que no llevas la cartera. Entras en un puesto de policía.', npc: L('どう|dou しました|shimashita か|ka 。', '¿Qué le ocurre?'), answer: 'u23-saifu', wrong: ['u23-kouban', 'u18-guai'] },
      { context: 'El policía quiere saber cómo es tu cartera. Es negra.', npc: L('どんな|donna さいふ|saifu です|desu か|ka 。', '¿Cómo es la cartera?'), answer: 'u23-kuroi', wrong: ['u23-saifu', 'u23-kasa'] },
      { context: 'Has perdido el pasaporte y quieres ir a la policía.', npc: L('なにか|nanika おこまり|okomari です|desu か|ka 。', '¿Necesita ayuda?'), answer: 'u23-kouban', wrong: ['u23-kuroi', 'u17-kippu'] },
    ],
    'u23-l2': [
      { context: 'Llegas tarde a la cita porque el tren no avanza.', npc: L('いま|ima どこ|doko ？', '¿Dónde estás?'), answer: 'u23-okurete', wrong: ['u23-hoka', 'u17-oriru'] },
      { context: 'En la pantalla del andén pone 運休 al lado de tu tren.', npc: L('はい|hai 、 どう|dou しました|shimashita か|ka 。', 'Sí, ¿qué ocurre?'), answer: 'u23-unkyuu', wrong: ['u23-okurete', 'u17-kono'] },
      { context: 'Por megafonía dicen que el servicio está parado. Quieres saber hasta cuándo.', npc: L('ただいま|tadaima うんてん|unten を|o みあわせて|miawasete います|imasu 。', 'En este momento el servicio está interrumpido.'), answer: 'u23-itsugoro', wrong: ['u23-unkyuu', 'u17-nanbansen'] },
    ],
    'u23-l3': [
      { context: 'De repente las lámparas empiezan a balancearse.', npc: L('ゆれて|yurete います|imasu ね|ne …', 'Se está moviendo todo…'), answer: 'u23-jishin', wrong: ['u23-hinanjo', 'u6-iidesune'] },
      { context: 'Estás en clase y el profesor grita esto mientras tiembla.', npc: 'u23-mamotte', answer: 'u21-wakarimashita', wrong: ['u23-hinanjo', 'u7-tanoshimi'] },
      { context: 'Tu casa ha quedado en mal estado y necesitas un sitio donde pasar la noche.', npc: L('ここ|koko は|wa あぶない|abunai です|desu 。', 'Aquí es peligroso.'), answer: 'u23-hinanjo', wrong: ['u23-jishin', 'u17-deguchi'] },
    ],
    'u23-l4': [
      { context: 'Una vecina viene a ver cómo estás. No te ha pasado nada.', npc: L('けが|kega は|wa ありません|arimasen か|ka 。', '¿No se ha hecho daño?'), answer: 'u23-daijoubu', wrong: ['u23-dousureba', 'u18-atama'] },
      { context: 'Al móvil le queda un 2 % de batería.', npc: L('なにか|nanika ひつよう|hitsuyou です|desu か|ka 。', '¿Necesita algo?'), answer: 'u23-juuden', wrong: ['u23-kazoku', 'u23-daijoubu'] },
      { context: 'Tu madre habrá visto el terremoto en las noticias y estará preocupada.', npc: L('でんわ|denwa を|o つかいます|tsukaimasu か|ka 。', '¿Quiere usar el teléfono?'), answer: 'u23-kazoku', wrong: ['u23-juuden', 'u23-dousureba'] },
    ],
  },
  turns: {
    'u23-c': [
      { npc: L('さきほど|sakihodo の|no じしん|jishin で|de 、 でんしゃ|densha が|ga とまって|tomatte います|imasu 。', 'Por el terremoto de antes, los trenes están parados.') },
      { me: { answer: 'u23-itsugoro', wrong: ['u23-kuroi', 'u23-juuden'], hint: 'Quieres saber cuándo volverán a funcionar.' } },
      { npc: L('まだ|mada わかりません|wakarimasen 。 いま|ima 、 せんろ|senro を|o しらべて|shirabete います|imasu 。', 'Todavía no se sabe. Ahora mismo están revisando las vías.') },
      { me: { answer: 'u23-hoka', wrong: ['u23-saifu', 'u23-jishin'], hint: 'Tienes que llegar como sea.' } },
      { npc: L('バス|basu が|ga あります|arimasu が|ga 、 とても|totemo こんで|konde います|imasu よ|yo 。', 'Hay autobús, pero va muy lleno.') },
      { me: { answer: 'u23-dousureba', wrong: ['u23-kouban', 'u23-daijoubu'], hint: 'No sabes qué te conviene hacer.' } },
      { npc: L('えき|eki で|de まって|matte ください|kudasai 。 あ|a 、 また|mata ゆれて|yurete います|imasu ！ あたま|atama を|o まもって|mamotte ください|kudasai ！', 'Espere en la estación. ¡Ay, vuelve a temblar! ¡Protéjase la cabeza!') },
      { me: { answer: 'u21-wakarimashita', wrong: ['u23-kazoku', 'u23-kuroi'], hint: 'Haces lo que te dice.' } },
      { npc: L('もう|mou だいじょうぶ|daijoubu です|desu 。 けが|kega は|wa ありません|arimasen か|ka 。', 'Ya ha pasado. ¿No se ha hecho daño?') },
      { me: { answer: 'u23-daijoubu', wrong: ['u23-okurete', 'u23-kasa'], hint: 'No te ha pasado nada.' } },
      { npc: L('よかった|yokatta 。 なにか|nanika ひつよう|hitsuyou です|desu か|ka 。', 'Menos mal. ¿Necesita algo?') },
      { me: { answer: 'u23-juuden', wrong: ['u23-kouban', 'u23-unkyuu'], hint: 'Te has quedado sin batería y quieres avisar a tu familia.' } },
      { npc: L('かいさつ|kaisatsu の|no よこ|yoko に|ni コンセント|konsento が|ga あります|arimasu 。 どうぞ|douzo 。', 'Junto a los tornos hay un enchufe. Adelante.') },
      { me: { answer: 'u1-arigatou', wrong: ['u1-douitashimashite', 'u23-takai'] } },
    ],
  },
};

export default text;
