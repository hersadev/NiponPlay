import type { Line, Story, StoryCharacter, StoryStep } from '../types';
import { L } from './line';

/*
 * Historias cortas para leer y escuchar. Cada palabra lleva su significado
 * (`kana|romaji|significado`, con `_` como espacio) y se puede tocar.
 * En las preguntas, la primera opción es la correcta: se barajan al mostrarlas.
 */

const n = (src: string, es: string): StoryStep => ({ kind: 'line', who: 'narrador', line: L(src, es) });
const s = (who: string, src: string, es: string): StoryStep => ({ kind: 'line', who, line: L(src, es) });
const q = (prompt: string, ...options: string[]): StoryStep => ({ kind: 'question', prompt, options });
const c = (prompt: string, ...opts: [Line, string, Line][]): StoryStep => ({
  kind: 'choice',
  prompt,
  options: opts.map(([say, who, reply]) => ({ say, reply: { who, line: reply } })),
});

const NARRADOR: StoryCharacter = { name: 'Narración', avatar: '📜', voice: 'm' };
const ALEX: StoryCharacter = { name: 'Alex (tú)', avatar: '🧑‍🎓', voice: 'f' };

export const STORIES: Story[] = [
  {
    id: 's1',
    title: 'Una mañana en el parque',
    titleJp: 'こうえんの あさ',
    cover: '🌳',
    summary: 'Sales a pasear temprano y te cruzas con la señora Tanaka y su perro.',
    unlockAfter: 'u1-c',
    cast: { narrador: NARRADOR, alex: ALEX, tanaka: { name: 'Sra. Tanaka', avatar: '👵', voice: 'f' }, pochi: { name: 'Pochi', avatar: '🐕', voice: 'm' } },
    steps: [
      n('あさ|asa|mañana です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) こうえん|kouen|parque に|ni|en います|imasu|está 。', 'Es por la mañana. Alex está en el parque.'),
      n('いぬ|inu|perro と|to|con おばあさん|obaasan|señora_mayor が|ga|(sujeto) きます|kimasu|viene 。', 'Viene una señora mayor con un perro.'),
      s('tanaka', 'おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。', 'Buenos días.'),
      c(
        'Devuelve el saludo',
        [L('おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。', 'Buenos días.'), 'tanaka', L('いい|ii|buen てんき|tenki|tiempo です|desu|hace ね|ne|¿verdad? 。', 'Hace buen tiempo, ¿verdad?')],
        [L('こんにちは|konnichiwa|hola 。', 'Hola.'), 'tanaka', L('あら|ara|vaya 、 もう|mou|ya こんにちは|konnichiwa|hola です|desu|es か|ka|(pregunta) 。 ふふ|fufu|jeje 。', 'Vaya, ¿ya es hora de «konnichiwa»? Jeje.')],
      ),
      n('いぬ|inu|perro の|no|de なまえ|namae|nombre は|wa|(tema) ポチ|pochi|Pochi です|desu|es 。', 'El perro se llama Pochi.'),
      s('pochi', 'ワン|wan|¡guau! ！', '¡Guau!'),
      q('¿Cómo se llama el perro?', 'Pochi', 'Tanaka', 'Alex'),
      s('tanaka', 'おげんき|ogenki|bien です|desu|estás か|ka|(pregunta) 。', '¿Qué tal estás?'),
      s('alex', 'はい|hai|sí 、 げんき|genki|bien です|desu|estoy 。 ありがとう|arigatou|gracias ございます|gozaimasu|(cortesía) 。', 'Sí, estoy bien. Muchas gracias.'),
      n('ポチ|pochi|Pochi が|ga|(sujeto) アレックス|arekkusu|Alex の|no|de くつ|kutsu|zapato を|o|(objeto) なめます|namemasu|lame 。', 'Pochi le lame el zapato a Alex.'),
      s('tanaka', 'あ|a|ay 、 すみません|sumimasen|perdone ！', '¡Ay, perdone!'),
      q('¿Por qué se disculpa la señora Tanaka?', 'Porque su perro lame el zapato de Alex', 'Porque llega tarde', 'Porque no sabe cómo se llama Alex'),
      s('tanaka', 'じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'Bueno, ¡hasta luego!'),
      c(
        'Despídete',
        [L('じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'Hasta luego.'), 'tanaka', L('また|mata|hasta_luego ね|ne|¿eh? 。', '¡Hasta luego!')],
        [L('さようなら|sayounara|adiós 。', 'Adiós.'), 'tanaka', L('さようなら|sayounara|adiós 、 アレックス|arekkusu|Alex さん|san|(sr./sra.) 。', 'Adiós, Alex.')],
      ),
    ],
  },
  {
    id: 's2',
    title: 'La clase nueva',
    titleJp: 'あたらしい クラス',
    cover: '🏫',
    summary: 'Primer día en la escuela de idiomas: el profesor pide que os presentéis.',
    unlockAfter: 'u2-c',
    cast: { narrador: NARRADOR, alex: ALEX, sensei: { name: 'Prof. Yamamoto', avatar: '👨‍🏫', voice: 'm' }, kenta: { name: 'Kenta', avatar: '🧑', voice: 'm' } },
    steps: [
      n('きょう|kyou|hoy は|wa|(tema) にほんご|nihongo|japonés の|no|de クラス|kurasu|clase です|desu|hay 。', 'Hoy hay clase de japonés.'),
      s('sensei', 'みなさん|minasan|todos 、 おはよう|ohayou|buenos_días ございます|gozaimasu|(cortesía) 。 わたし|watashi|yo は|wa|(tema) やまもと|yamamoto|Yamamoto です|desu|soy 。', 'Buenos días a todos. Soy Yamamoto.'),
      s('sensei', 'にほんご|nihongo|japonés の|no|de せんせい|sensei|profesor です|desu|soy 。', 'Soy el profesor de japonés.'),
      q('¿Quién es Yamamoto?', 'El profesor de japonés', 'Un estudiante nuevo', 'El padre de Kenta'),
      n('クラス|kurasu|clase に|ni|en は|wa|(tema) がくせい|gakusei|estudiantes が|ga|(sujeto) ごにん|gonin|cinco_personas います|imasu|hay 。', 'En la clase hay cinco estudiantes.'),
      q('¿Cuántos estudiantes hay en la clase?', 'Cinco', 'Tres', 'Diez'),
      s('sensei', 'じゃあ|jaa|bueno 、 じこしょうかい|jikoshoukai|presentación を|o|(objeto) しましょう|shimashou|hagamos 。', 'Bueno, vamos a presentarnos.'),
      s('kenta', 'はじめまして|hajimemashite|encantado 。 けんた|kenta|Kenta です|desu|soy 。 がくせい|gakusei|estudiante です|desu|soy 。', 'Encantado. Soy Kenta. Soy estudiante.'),
      c(
        'Te toca presentarte',
        [
          L('はじめまして|hajimemashite|encantado/a 。 アレックス|arekkusu|Alex です|desu|soy 。 よろしく|yoroshiku|mucho_gusto おねがいします|onegaishimasu|(por_favor) 。', 'Encantado/a. Soy Alex. Mucho gusto.'),
          'sensei',
          L('よろしく|yoroshiku|mucho_gusto おねがいします|onegaishimasu|(por_favor) 。', 'Mucho gusto.'),
        ],
        [
          L('アレックス|arekkusu|Alex です|desu|soy 。 かいしゃいん|kaishain|empleado/a です|desu|soy 。', 'Soy Alex. Trabajo en una empresa.'),
          'sensei',
          L('へえ|hee|anda 、 かいしゃいん|kaishain|empleado/a です|desu|eres か|ka|(pregunta) 。 よろしく|yoroshiku|mucho_gusto 。', 'Anda, ¿trabajas en una empresa? Mucho gusto.'),
        ],
      ),
      s('kenta', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 えんぴつ|enpitsu|lápiz 、 あります|arimasu|tienes か|ka|(pregunta) 。', 'Alex, ¿tienes un lápiz?'),
      s('alex', 'はい|hai|sí 、 どうぞ|douzo|toma 。', 'Sí, toma.'),
      s('kenta', 'ありがとう|arigatou|gracias ！', '¡Gracias!'),
      q('¿Qué le pide Kenta a Alex?', 'Un lápiz', 'Su nombre', 'Agua'),
      s('sensei', 'じゃあ|jaa|bueno 、 はじめましょう|hajimemashou|empecemos ！', 'Bueno, ¡empecemos!'),
    ],
  },
  {
    id: 's3',
    title: 'Ramen en Osaka',
    titleJp: 'おおさかの ラーメン',
    cover: '🍜',
    summary: 'En un restaurante de ramen, alguien te oye hablar y quiere saber de dónde eres.',
    unlockAfter: 'u3-c',
    cast: { narrador: NARRADOR, alex: ALEX, maria: { name: 'María', avatar: '👩', voice: 'f' }, tenin: { name: 'Cocinero', avatar: '👨‍🍳', voice: 'm' } },
    steps: [
      n('よる|yoru|noche です|desu|es 。 アレックス|arekkusu|Alex は|wa|(tema) おおさか|oosaka|Osaka の|no|de ラーメンや|raamenya|restaurante_de_ramen に|ni|en います|imasu|está 。', 'Es de noche. Alex está en un restaurante de ramen de Osaka.'),
      n('となり|tonari|al_lado に|ni|en おんな|onna|mujer の|no|(de) ひと|hito|persona が|ga|(sujeto) います|imasu|hay 。', 'A su lado hay una mujer.'),
      s('maria', 'すみません|sumimasen|perdona 、 スペイン|supein|España の|no|de かた|kata|persona_(cortés) です|desu|eres か|ka|(pregunta) 。', 'Perdona, ¿eres de España?'),
      c(
        'Responde',
        [L('はい|hai|sí 、 そう|sou|así です|desu|es 。 スペイン|supein|España から|kara|desde きました|kimashita|vine 。', 'Sí, así es. Vengo de España.'), 'maria', L('わたし|watashi|yo は|wa|(tema) メキシコ|mekishiko|México から|kara|desde きました|kimashita|vine 。', 'Yo vengo de México.')],
        [L('はい|hai|sí 。 わたし|watashi|yo は|wa|(tema) スペイン|supein|España じん|jin|(nacionalidad) です|desu|soy 。', 'Sí. Soy español/a.'), 'maria', L('わたし|watashi|yo は|wa|(tema) メキシコ|mekishiko|México じん|jin|(nacionalidad) です|desu|soy 。', 'Yo soy mexicana.')],
      ),
      s('maria', 'マリア|maria|María です|desu|soy 。 とうきょう|toukyou|Tokio に|ni|en すんで|sunde|viviendo います|imasu|estoy 。', 'Soy María. Vivo en Tokio.'),
      q('¿De dónde es María?', 'De México', 'De España', 'De Japón'),
      q('¿Dónde vive María?', 'En Tokio', 'En Osaka', 'En Kioto'),
      s('maria', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 にほんご|nihongo|japonés が|ga|(sujeto) じょうず|jouzu|hábil です|desu|eres ね|ne|¿eh? 。', 'Alex, qué bien hablas japonés.'),
      c(
        'Responde al cumplido',
        [L('いいえ|iie|no 、 まだまだ|madamada|aún_me_falta です|desu|(es) 。', 'Qué va, aún me falta mucho.'), 'maria', L('わたし|watashi|yo も|mo|también まだまだ|madamada|aún_me_falta です|desu|(es) 。', 'A mí también me falta mucho.')],
        [L('はい|hai|sí 、 そう|sou|así です|desu|es 。', 'Sí, así es.'), 'narrador', L('マリア|maria|María は|wa|(tema) すこし|sukoshi|un_poco わらいます|waraimasu|se_ríe 。', 'María se ríe un poco.')],
      ),
      s('tenin', 'おまたせ|omatase|perdón_por_la_espera しました|shimashita|(he_hecho) 。 ラーメン|raamen|ramen です|desu|aquí_está 。', 'Perdón por la espera. Aquí tienen el ramen.'),
      s('alex', 'いただきます|itadakimasu|¡que_aproveche! ！', '¡Que aproveche!'),
      n('ふたり|futari|los_dos は|wa|(tema) スペイン|supein|España ご|go|idioma で|de|en はなします|hanashimasu|hablan 。', 'Los dos hablan en español.'),
      q('¿En qué idioma acaban hablando?', 'En español', 'En japonés', 'En inglés'),
    ],
  },
  {
    id: 's4',
    title: 'Mi primer konbini',
    titleJp: 'はじめての コンビニ',
    cover: '🏪',
    summary: 'Entras en una tienda abierta 24 horas a comprar la cena.',
    unlockAfter: 'u4-c',
    cast: { narrador: NARRADOR, alex: ALEX, tenin: { name: 'Dependiente', avatar: '🧑‍💼', voice: 'm' } },
    steps: [
      n('アレックス|arekkusu|Alex は|wa|(tema) コンビニ|konbini|tienda_24_h に|ni|a いきます|ikimasu|va 。', 'Alex va a una tienda 24 horas.'),
      s('tenin', 'いらっしゃいませ|irasshaimase|¡bienvenido/a! 。', '¡Bienvenido/a!'),
      q('Al entrar, el dependiente dice «irasshaimase». ¿Qué se suele hacer?', 'Nada, como mucho una leve inclinación', 'Responder también «irasshaimase»', 'Decir «gochisousama deshita»'),
      n('アレックス|arekkusu|Alex は|wa|(tema) おべんとう|obentou|bentō と|to|y おちゃ|ocha|té を|o|(objeto) かいます|kaimasu|compra 。', 'Alex compra un bentō y un té.'),
      s('tenin', 'おべんとう|obentou|bentō 、 あたためます|atatamemasu|caliento か|ka|(pregunta) 。', '¿Le caliento el bentō?'),
      c(
        'Responde',
        [L('いいえ|iie|no 、 だいじょうぶ|daijoubu|está_bien です|desu|(es) 。', 'No, así está bien.'), 'tenin', L('かしこまりました|kashikomarimashita|entendido 。', 'Entendido.')],
        [L('はい|hai|sí 、 おねがいします|onegaishimasu|por_favor 。', 'Sí, por favor.'), 'tenin', L('しょうしょう|shoushou|un_momento おまち|omachi|espere ください|kudasai|por_favor 。', 'Espere un momento, por favor.')],
      ),
      s('tenin', 'ぜんぶ|zenbu|todo で|de|en_total ろっぴゃく|roppyaku|seiscientos えん|en|yenes です|desu|son 。', 'En total son 600 yenes.'),
      q('¿Cuánto cuesta todo?', '600 yenes', '300 yenes', '800 yenes'),
      s('alex', 'カード|kaado|tarjeta で|de|con いい|ii|bien です|desu|está か|ka|(pregunta) 。', '¿Puedo pagar con tarjeta?'),
      s('tenin', 'はい|hai|sí 、 どうぞ|douzo|adelante 。', 'Sí, adelante.'),
      n('アレックス|arekkusu|Alex は|wa|(tema) こうえん|kouen|parque で|de|en おべんとう|obentou|bentō を|o|(objeto) たべます|tabemasu|come 。', 'Alex se come el bentō en el parque.'),
      s('alex', 'いただきます|itadakimasu|¡que_aproveche! 。 … おいしい|oishii|¡qué_rico! ！', 'Que aproveche… ¡Qué rico!'),
      q('¿Dónde se come Alex el bentō?', 'En el parque', 'En la tienda', 'En casa'),
    ],
  },
  {
    id: 's5',
    title: 'El niño perdido',
    titleJp: 'まいごの こ',
    cover: '🧒',
    summary: 'Cerca de la estación, un niño llora porque no encuentra a su madre.',
    unlockAfter: 'u5-c',
    cast: {
      narrador: NARRADOR,
      alex: ALEX,
      taro: { name: 'Taro', avatar: '👦', voice: 'm' },
      policia: { name: 'Policía', avatar: '👮', voice: 'm' },
      mama: { name: 'Madre de Taro', avatar: '👩', voice: 'f' },
    },
    steps: [
      n('えき|eki|estación の|no|de ちかく|chikaku|cerca で|de|en おとこ|otoko|chico の|no|(de) こ|ko|niño が|ga|(sujeto) ないて|naite|llorando います|imasu|está 。', 'Cerca de la estación, un niño está llorando.'),
      c(
        'Acércate a él',
        [L('だいじょうぶ|daijoubu|bien です|desu|estás か|ka|(pregunta) 。', '¿Estás bien?'), 'taro', L('ママ|mama|mamá が|ga|(sujeto) いません|imasen|no_está … 。', 'Mi mamá no está…')],
        [L('どう|dou|qué しました|shimashita|pasó か|ka|(pregunta) 。', '¿Qué te pasa?'), 'taro', L('ママ|mama|mamá が|ga|(sujeto) いません|imasen|no_está … 。', 'Mi mamá no está…')],
      ),
      q('¿Qué le pasa al niño?', 'No encuentra a su madre', 'Tiene hambre', 'Le duele un pie'),
      s('alex', 'ママ|mama|mamá は|wa|(tema) どこ|doko|dónde です|desu|está か|ka|(pregunta) 。', '¿Dónde está tu mamá?'),
      s('taro', 'わかりません|wakarimasen|no_lo_sé 。 デパート|depaato|grandes_almacenes に|ni|a いきました|ikimashita|fuimos 。', 'No lo sé. Fuimos a los grandes almacenes.'),
      n('アレックス|arekkusu|Alex は|wa|(tema) おまわりさん|omawarisan|policía に|ni|a ききます|kikimasu|pregunta 。', 'Alex le pregunta a un policía.'),
      s('alex', 'すみません|sumimasen|disculpe 。 デパート|depaato|grandes_almacenes は|wa|(tema) どこ|doko|dónde です|desu|está か|ka|(pregunta) 。', 'Disculpe, ¿dónde están los grandes almacenes?'),
      s('policia', 'まっすぐ|massugu|recto いって|itte|vaya 、 ひだり|hidari|izquierda に|ni|a まがって|magatte|gire ください|kudasai|por_favor 。', 'Siga recto y gire a la izquierda.'),
      q('¿Cómo se llega a los grandes almacenes?', 'Recto y luego a la izquierda', 'Recto y luego a la derecha', 'Están detrás de la estación'),
      n('デパート|depaato|grandes_almacenes の|no|de まえ|mae|delante に|ni|en おんな|onna|mujer の|no|(de) ひと|hito|persona が|ga|(sujeto) います|imasu|hay 。', 'Delante de los grandes almacenes hay una mujer.'),
      s('mama', 'たろう|tarou|Taro ！', '¡Taro!'),
      s('taro', 'ママ|mama|mamá ！', '¡Mamá!'),
      s('mama', 'ほんとうに|hontouni|de_verdad ありがとう|arigatou|gracias ございました|gozaimashita|(cortesía) 。', 'Muchísimas gracias, de verdad.'),
      c(
        'Responde',
        [L('どういたしまして|douitashimashite|de_nada 。', 'De nada.'), 'taro', L('ありがとう|arigatou|gracias ！ バイバイ|baibai|adiós ！', '¡Gracias! ¡Adiós!')],
        [L('いいえ|iie|no 、 いいえ|iie|no 。 じゃあ|jaa|bueno 、 また|mata|hasta_luego 。', 'No hay de qué. Hasta luego.'), 'taro', L('バイバイ|baibai|adiós ！', '¡Adiós!')],
      ),
      q('¿Dónde estaba la madre de Taro?', 'Delante de los grandes almacenes', 'En la estación', 'Con el policía'),
    ],
  },
  {
    id: 's6',
    title: 'Noche de karaoke',
    titleJp: 'カラオケの よる',
    cover: '🎤',
    summary: 'Yuki te invita al karaoke y aparece Kenta, que llega tarde.',
    unlockAfter: 'u6-c',
    cast: { narrador: NARRADOR, alex: ALEX, yuki: { name: 'Yuki', avatar: '👧', voice: 'f' }, kenta: { name: 'Kenta', avatar: '🧑', voice: 'm' } },
    steps: [
      n('きんようび|kinyoubi|viernes の|no|de よる|yoru|noche 。 アレックス|arekkusu|Alex と|to|y ゆき|yuki|Yuki は|wa|(tema) カラオケ|karaoke|karaoke に|ni|en います|imasu|están 。', 'Viernes por la noche. Alex y Yuki están en el karaoke.'),
      s('yuki', 'アレックス|arekkusu|Alex さん|san|(sr./sra.) 、 なに|nani|qué を|o|(objeto) うたいます|utaimasu|cantas か|ka|(pregunta) 。', 'Alex, ¿qué vas a cantar?'),
      c(
        'Elige canción',
        [
          L('アニメ|anime|anime の|no|de うた|uta|canción を|o|(objeto) うたいます|utaimasu|canto 。', 'Una canción de anime.'),
          'yuki',
          L('いい|ii|bien です|desu|está ね|ne|¿eh? ！ わたし|watashi|yo も|mo|también アニメ|anime|anime が|ga|(sujeto) だいすき|daisuki|encanta です|desu|(es) 。', '¡Genial! A mí también me encanta el anime.'),
        ],
        [
          L('スペイン|supein|España の|no|de うた|uta|canción を|o|(objeto) うたいます|utaimasu|canto 。', 'Una canción española.'),
          'yuki',
          L('わあ|waa|¡hala! 、 たのしみ|tanoshimi|qué_ganas です|desu|(es) ！', '¡Hala, qué ganas de oírla!'),
        ],
      ),
      n('そこ|soko|entonces に|ni|(en_ese_momento) けんた|kenta|Kenta が|ga|(sujeto) きます|kimasu|llega 。', 'En ese momento llega Kenta.'),
      s('kenta', 'こんばんは|konbanwa|buenas_noches ！ おそく|osoku|tarde なって|natte|llegar すみません|sumimasen|perdón 。', '¡Buenas noches! Perdón por llegar tarde.'),
      q('¿Por qué se disculpa Kenta?', 'Porque llega tarde', 'Porque no sabe cantar', 'Porque no le gusta el karaoke'),
      s('yuki', 'けんた|kenta|Kenta くん|kun|(chico) の|no|de しゅみ|shumi|afición は|wa|(tema) うた|uta|cantar です|desu|es よ|yo|(¡eh!) 。', 'La afición de Kenta es cantar, ¿sabes?'),
      s('kenta', 'はい|hai|sí 、 うた|uta|cantar が|ga|(sujeto) だいすき|daisuki|encanta です|desu|(es) 。 でも|demo|pero ダンス|dansu|bailar は|wa|(tema) あまり|amari|no_mucho … 。', 'Sí, me encanta cantar. Pero bailar, no mucho…'),
      q('¿Qué no le gusta mucho a Kenta?', 'Bailar', 'Cantar', 'El anime'),
      n('さんにん|sannin|los_tres は|wa|(tema) じゅういちじ|juuichiji|las_once まで|made|hasta うたいます|utaimasu|cantan 。', 'Los tres cantan hasta las once.'),
      s('yuki', 'たのしかった|tanoshikatta|¡qué_bien_lo_pasé! ！ また|mata|otra_vez いっしょ|issho|juntos に|ni|(adv.) きません|kimasen|venimos か|ka|(pregunta) 。', '¡Lo he pasado genial! ¿Volvemos juntos otro día?'),
      c(
        'Responde a la invitación',
        [L('はい|hai|sí 、 ぜひ|zehi|¡claro! ！', '¡Sí, me encantaría!'), 'yuki', L('やった|yatta|¡bien! ！', '¡Bien!')],
        [L('いい|ii|bien です|desu|está ね|ne|¿eh? 。', '¡Qué buena idea!'), 'yuki', L('じゃあ|jaa|entonces 、 らいしゅう|raishuu|la_semana_que_viene ！', '¡Pues la semana que viene!')],
      ),
      q('¿Hasta qué hora cantan?', 'Hasta las once', 'Hasta las tres', 'Hasta las nueve y media'),
    ],
  },
  {
    id: 's7',
    title: 'Fuegos artificiales',
    titleJp: 'はなび',
    cover: '🎆',
    summary: 'Quedas con Yuki para ver los fuegos de verano, pero ella no aparece…',
    unlockAfter: 'u7-c',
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
  },
];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);
