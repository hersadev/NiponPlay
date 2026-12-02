import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u21: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u21-wakarimasen', 'わかりません|wakarimasen', 'No lo entiendo', 'Con すみません delante suena más amable: すみません、わかりません.'),
    P('u21-mouichido', 'もう|mou いちど|ichido おねがいします|onegaishimasu', 'Otra vez, por favor', 'Nadie se molesta por oírla. Puedes decirla todas las veces que haga falta.'),
    P('u21-yukkuri', 'ゆっくり|yukkuri おねがいします|onegaishimasu', 'Más despacio, por favor'),
    P('u21-wakarimashita', 'はい|hai 、 わかりました|wakarimashita', 'Sí, entendido', 'わかりました es el pasado de わかります: «ya lo he entendido». Sirve también como «de acuerdo».'),
    P('u21-chotto', 'ちょっと|chotto まって|matte ください|kudasai', 'Un momento, por favor', 'Para ganar tiempo mientras buscas la palabra o abres el traductor. Entre amigos, ちょっと まって.'),
    P('u21-ttenandesuka', 'それ|sore って|tte なん|nan です|desu か|ka', '¿Qué es eso?', 'Cambia それ por la palabra que no entiendes: 「ちかてつ」って なんですか. Es la forma más rápida de preguntar qué significa algo.'),
    P('u21-nihongode', 'にほんご|nihongo で|de なん|nan と|to いいます|iimasu か|ka', '¿Cómo se dice en japonés?', 'Señala algo y pregúntalo. Con これは delante: «¿cómo se dice esto en japonés?».'),
    P('u21-kaite', 'かいて|kaite もらえます|moraemasu か|ka', '¿Me lo puede escribir?', 'Muy útil con nombres de sitios, direcciones y números: te lo apuntan en un papel o en el móvil.'),
    P('u21-imi', 'どういう|douiu いみ|imi です|desu か|ka', '¿Qué quiere decir?', 'いみ es «significado». Sirve para una palabra, una frase o un cartel entero.'),
    P('u21-eigo', 'えいご|eigo で|de いい|ii です|desu か|ka', '¿Puede ser en inglés?', 'Para cuando ya no hay manera. Mucha gente lee inglés mejor de lo que lo habla: escribirlo también ayuda.'),
  ],
  respond: {
    'u21-l1': [
      { context: 'Un señor te pregunta algo en la calle y no entiendes nada.', npc: L('すみません|sumimasen 、 ゆうびんきょく|yuubinkyoku は|wa この|kono へん|hen です|desu か|ka 。', 'Perdone, ¿la oficina de correos está por aquí?'), answer: 'u21-wakarimasen', wrong: ['u2-haisou', 'u1-douitashimashite'] },
      { context: 'El dependiente te ha contestado muy deprisa.', npc: L('おもちかえり|omochikaeri です|desu か|ka 。 てんない|tennai です|desu か|ka 。', '¿Es para llevar o para tomar aquí?'), answer: 'u21-yukkuri', wrong: ['u2-kochirakoso', 'u21-wakarimashita'] },
      { context: 'Anuncian la próxima estación, pero no lo has oído bien.', npc: L('つぎ|tsugi は|wa しぶや|shibuya です|desu 。', 'La próxima es Shibuya.'), answer: 'u21-mouichido', wrong: ['u21-wakarimashita', 'u1-sayounara'] },
    ],
    'u21-l2': [
      { context: 'En la carta hay una palabra que no conoces.', npc: L('おまかせ|omakase は|wa いかが|ikaga です|desu か|ka 。', '¿Qué le parece el omakase?'), answer: 'u21-ttenandesuka', wrong: ['u21-nihongode', 'u21-yukkuri'] },
      { context: 'Quieres saber cómo se llama en japonés lo que estás señalando.', npc: L('はい|hai ？ なん|nan です|desu か|ka 。', '¿Sí? ¿Qué pasa?'), answer: 'u21-nihongode', wrong: ['u21-imi', 'u21-wakarimasen'] },
    ],
    'u21-l3': [
      { context: 'Te preguntan algo y necesitas unos segundos para buscar la palabra en el móvil.', npc: L('ごちゅうもん|gochuumon は|wa おきまり|okimari です|desu か|ka 。', '¿Ya ha decidido qué va a pedir?'), answer: 'u21-chotto', wrong: ['u21-wakarimashita', 'u2-hajimemashite'] },
      { context: 'Te dicen una dirección larguísima que no vas a recordar.', npc: L('あさくさ|asakusa ろくちょうめ|rokuchoume の|no じゅうにばん|juuniban です|desu 。', 'Es en Asakusa, 6-chome, número 12.'), answer: 'u21-kaite', wrong: ['u21-nihongode', 'u2-yoroshiku'] },
      { context: 'Has probado tres veces en japonés y sigues sin entender.', npc: L('ですから|desukara 、 ここ|koko で|de のりかえ|norikae です|desu 。', 'Le digo que aquí hay que hacer transbordo.'), answer: 'u21-eigo', wrong: ['u21-wakarimashita', 'u3-madamada'] },
    ],
  },
  turns: {
    'u21-c': [
      { npc: L('だいじょうぶ|daijoubu です|desu か|ka 。 どこ|doko に|ni いきます|ikimasu か|ka 。', '¿Está bien? ¿Adónde va?') },
      { me: { answer: 'u21-yukkuri', wrong: ['u2-yoroshiku', 'u3-madamada'], hint: 'Habla demasiado deprisa.' } },
      { npc: L('どこ|doko に|ni 、 いきます|ikimasu か|ka 。', '¿Adónde… va?') },
      { me: { answer: L('この|kono ホテル|hoteru です|desu 。', 'A este hotel.'), wrong: ['u21-wakarimashita', 'u1-oyasumi'], hint: 'Le enseñas la reserva en el móvil.', phrase: null } },
      { npc: L('ああ|aa 、 ちかてつ|chikatetsu で|de ふたつ|futatsu です|desu よ|yo 。', 'Ah, son dos paradas en chikatetsu.') },
      { me: { answer: L('ちかてつ|chikatetsu って|tte なん|nan です|desu か|ka 。', '¿Qué es «chikatetsu»?'), wrong: ['u21-kaite', 'u2-haisou'], hint: 'No conoces la palabra ちかてつ.', phrase: 'u21-ttenandesuka' } },
      { npc: L('メトロ|metoro です|desu 。 ほら|hora 、 あそこ|asoko 。', 'El metro. Mira, allí.') },
      { me: { answer: 'u21-wakarimashita', wrong: ['u21-wakarimasen', 'u21-mouichido'], hint: 'Ahora sí lo has entendido.' } },
      { npc: L('えき|eki の|no なまえ|namae は|wa あさくさばし|asakusabashi です|desu 。', 'La estación se llama Asakusabashi.') },
      { me: { answer: 'u21-kaite', wrong: ['u21-eigo', 'u3-sukoshi'], hint: 'Es un nombre largo y no te lo vas a aprender.' } },
      { npc: L('はい|hai 、 どうぞ|douzo 。 きをつけて|kiotsukete 。', 'Aquí tiene. Vaya con cuidado.') },
      { me: { answer: 'u1-arigatou', wrong: ['u1-douitashimashite', 'u21-mouichido'] } },
    ],
  },
};

export default text;
