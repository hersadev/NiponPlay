import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u26: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u26-juumin', 'じゅうみん|juumin とうろく|touroku を|o したい|shitai です|desu', 'Quiero empadronarme', 'Tienes 14 días desde que te mudas para hacerlo en el くやくしょ (区役所), el ayuntamiento del barrio. Te apuntan la dirección en la tarjeta de residencia.'),
    P('u26-zairyuu', 'ざいりゅう|zairyuu カード|kaado です|desu', 'Esta es mi tarjeta de residencia', 'La ざいりゅうカード (在留カード) te la dan al llegar en los grandes aeropuertos. Es tu documento en Japón: llévala siempre encima.'),
    P('u26-madoguchi', 'まどぐち|madoguchi は|wa どこ|doko です|desu か|ka', '¿Dónde está la ventanilla?', 'まどぐち es la ventanilla de atención. En el 区役所, primero se saca número y se espera a que te llamen.'),
    P('u26-kakikata', 'かきかた|kakikata を|o おしえて|oshiete ください|kudasai', '¿Me explica cómo se rellena?', 'Verbo + かた = «la forma de…»: かきかた, cómo se escribe. Algunos formularios piden tu nombre también en katakana.'),
    P('u26-sim', 'シム|shimu カード|kaado が|ga ほしい|hoshii です|desu', 'Quiero una tarjeta SIM', 'Cosa + が ほしいです = «quiero…». Para un contrato largo suelen pedir la ざいりゅうカード y una cuenta bancaria.'),
    P('u26-kouza', 'ぎんこう|ginkou こうざ|kouza を|o つくりたい|tsukuritai です|desu', 'Quiero abrir una cuenta bancaria', 'Verbo + たいです = «quiero hacer…». Algunos bancos piden llevar seis meses en el país; el banco de correos (ゆうちょ) suele ponerlo más fácil.'),
    P('u26-hanko', 'はんこ|hanko は|wa ひつよう|hitsuyou です|desu か|ka', '¿Hace falta sello?', 'Cada vez se pide menos, pero algunos bancos y caseros aún quieren el sello personal (はんこ) en vez de tu firma.'),
    P('u26-bangou', 'でんわ|denwa ばんごう|bangou が|ga まだ|mada ありません|arimasen', 'Aún no tengo número de teléfono', 'El círculo vicioso: para la SIM te piden banco, y para el banco, teléfono. Empieza con una SIM o eSIM de solo datos.'),
    P('u26-heya', 'へや|heya を|o さがして|sagashite います|imasu', 'Estoy buscando piso', 'へや es «habitación» y también «piso». Para una estancia corta, mucha gente empieza en una シェアハウス (piso compartido).'),
    P('u26-yachin', 'やちん|yachin は|wa いくら|ikura です|desu か|ka', '¿Cuánto es el alquiler?', 'やちん es el alquiler mensual. Pregunta también por かんりひ, los gastos de comunidad, que van aparte.'),
    P('u26-shikikin', 'しききん|shikikin と|to れいきん|reikin は|wa あります|arimasu か|ka', '¿Hay que pagar fianza y reikin?', 'しききん es la fianza: te devuelven una parte al irte. れいきん es un regalo al casero, y ese no vuelve.'),
    P('u26-ekikara', 'えき|eki から|kara なんぷん|nanpun です|desu か|ka', '¿A cuántos minutos está de la estación?', 'En los anuncios verás 駅徒歩5分: «a cinco minutos a pie de la estación». Cuanto más cerca, más caro.'),
    P('u26-moeru', 'もえる|moeru ごみ|gomi は|wa なんようび|nanyoubi です|desu か|ka', '¿Qué día se saca la basura que se quema?', 'もえる ごみ (la que se quema) suele salir dos días por semana. El resto, plástico, latas o botellas, tiene su propio día.'),
    P('u26-nanigomi', 'これ|kore は|wa なに|nani ごみ|gomi です|desu か|ka', '¿Esto a qué basura va?', 'なにごみ es «¿qué tipo de basura?». Los japoneses también lo preguntan: cada ciudad tiene sus normas.'),
    P('u26-asa', 'あさ|asa はちじ|hachiji まで|made に|ni だして|dashite ください|kudasai', 'Sáquela antes de las ocho de la mañana', 'までに es «antes de, como muy tarde». La basura se saca la misma mañana, no la noche anterior.'),
    P('u26-shirimasen', 'すみません|sumimasen 、 しりません|shirimasen でした|deshita', 'Perdone, no lo sabía', 'しりませんでした es el pasado de しりません: «no lo sabía». Ideal cuando un vecino te corrige.'),
  ],
  respond: {
    'u26-l1': [
      { context: 'Acabas de mudarte a tu piso de Tokio y vas al ayuntamiento del barrio.', npc: L('きょう|kyou は|wa どう|dou されました|saremashita か|ka 。', '¿Qué trámite viene a hacer hoy?'), answer: 'u26-juumin', wrong: ['u26-madoguchi', 'u9-checkin'] },
      { context: 'El funcionario te pide un documento de identidad.', npc: L('みぶん|mibun しょうめいしょ|shoumeisho を|o おねがいします|onegaishimasu 。', 'Su documento de identidad, por favor.'), answer: 'u26-zairyuu', wrong: ['u26-kakikata', 'u9-pasupooto'] },
      { context: 'Te dan un formulario lleno de casillas que no entiendes.', npc: L('これ|kore に|ni かいて|kaite ください|kudasai 。', 'Rellene esto, por favor.'), answer: 'u26-kakikata', wrong: ['u26-zairyuu', 'u26-juumin'] },
    ],
    'u26-l2': [
      { context: 'Entras en una tienda de móviles. Necesitas un número japonés.', npc: L('いらっしゃいませ|irasshaimase 。', '¡Bienvenido/a!'), answer: 'u26-sim', wrong: ['u26-kouza', 'u26-hanko'] },
      { context: 'Estás en el banco.', npc: L('ごようけん|goyouken は|wa ？', '¿Qué desea?'), answer: 'u26-kouza', wrong: ['u26-sim', 'u26-bangou'] },
      { context: 'El banco te pide un teléfono japonés, pero aún no tienes SIM.', npc: L('でんわ|denwa ばんごう|bangou を|o かいて|kaite ください|kudasai 。', 'Escriba su número de teléfono.'), answer: 'u26-bangou', wrong: ['u26-hanko', 'u26-sim'] },
    ],
    'u26-l3': [
      { context: 'Entras en una inmobiliaria.', npc: L('なにか|nanika おさがし|osagashi です|desu か|ka 。', '¿Busca algo?'), answer: 'u26-heya', wrong: ['u26-yachin', 'u26-kouza'] },
      { context: 'Te enseñan un piso que te gusta. Quieres saber el precio.', npc: L('この|kono へや|heya は|wa どう|dou です|desu か|ka 。', '¿Qué le parece este piso?'), answer: 'u26-yachin', wrong: ['u26-heya', 'u26-ekikara'] },
      { context: 'Te han contado que al alquilar en Japón hay pagos extra al principio.', npc: L('やちん|yachin は|wa ろくまん|rokuman えん|en です|desu 。', 'El alquiler son 60.000 yenes.'), answer: 'u26-shikikin', wrong: ['u26-heya', 'u26-sim'] },
    ],
    'u26-l4': [
      { context: 'Tienes la bolsa de basura de la cocina llena y no sabes qué día se recoge.', npc: L('こんにちは|konnichiwa 。 どう|dou しました|shimashita か|ka 。', 'Hola, ¿qué pasa?'), answer: 'u26-moeru', wrong: ['u26-shirimasen', 'u26-yachin'] },
      { context: 'Tienes una sartén vieja y no sabes cómo tirarla.', npc: L('なにか|nanika おこまり|okomari です|desu か|ka 。', '¿Necesita ayuda?'), answer: 'u26-nanigomi', wrong: ['u26-moeru', 'u26-shirimasen'] },
      { context: 'Una vecina te avisa de que has sacado la basura el día que no tocaba. Ha sido sin querer.', npc: L('きょう|kyou は|wa プラスチック|purasuchikku の|no ひ|hi じゃ|ja ありません|arimasen よ|yo 。', 'Hoy no es día de plástico.'), answer: 'u26-shirimasen', wrong: ['u26-nanigomi', 'u26-moeru'] },
    ],
  },
  turns: {
    'u26-c': [
      { npc: L('はじめまして|hajimemashite 。 となり|tonari の|no すずき|suzuki です|desu 。', 'Encantada. Soy Suzuki, la vecina de al lado.') },
      { me: { answer: L('はじめまして|hajimemashite 。 アレックス|arekkusu です|desu 。 よろしく|yoroshiku おねがいします|onegaishimasu 。', 'Encantado/a. Soy Alex. Mucho gusto.'), wrong: ['u26-shirimasen', 'u26-heya'], phrase: 'u2-hajimemashite' } },
      { npc: L('これ|kore 、 ごみ|gomi の|no カレンダー|karendaa です|desu 。', 'Toma, el calendario de la basura.') },
      { me: { answer: 'u26-moeru', wrong: ['u26-yachin', 'u26-kouza'], hint: 'Quieres saber qué día se saca la basura que se quema.' } },
      { npc: L('げつようび|getsuyoubi と|to もくようび|mokuyoubi です|desu 。 あさ|asa はちじ|hachiji まで|made に|ni だして|dashite ください|kudasai 。', 'Los lunes y los jueves. Sáquela antes de las ocho de la mañana.') },
      { me: { answer: 'u21-wakarimashita', wrong: ['u26-heya', 'u26-ekikara'] } },
      { npc: L('なにか|nanika しつもん|shitsumon は|wa あります|arimasu か|ka 。', '¿Alguna pregunta?') },
      { me: { answer: L('ペットボトル|pettobotoru は|wa なに|nani ごみ|gomi です|desu か|ka 。', '¿Y las botellas de plástico a qué basura van?'), wrong: ['u26-sim', 'u26-zairyuu'], hint: 'Tienes un montón de botellas de plástico.', phrase: 'u26-nanigomi' } },
      { npc: L('キャップ|kyappu と|to ラベル|raberu を|o とって|totte 、 しげん|shigen ごみ|gomi です|desu 。', 'Sin tapón ni etiqueta, van al reciclaje.') },
      { me: { answer: 'u26-shirimasen', wrong: ['u26-kouza', 'u26-hanko'], hint: 'Ayer las tiraste tal cual con la basura normal.' } },
      { npc: L('だいじょうぶ|daijoubu です|desu よ|yo 。 なにか|nanika あったら|attara 、 いつでも|itsudemo どうぞ|douzo 。', 'No pasa nada. Si necesita algo, aquí estoy.') },
      { me: { answer: 'u1-arigatou', wrong: ['u1-douitashimashite', 'u26-yachin'] } },
    ],
  },
};

export default text;
