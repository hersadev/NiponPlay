import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u24: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u24-sasotte', 'さそって|sasotte くれて|kurete ありがとう|arigatou', 'Gracias por invitarme', 'Antes de decir que no, agradece la invitación: suaviza mucho el rechazo. 〜て くれて ありがとう = «gracias por…».'),
    P('u24-chotto', 'きょう|kyou は|wa ちょっと|chotto …', 'Hoy no me va bien', 'No hace falta terminar la frase ni dar el motivo: el silencio después de ちょっと ya dice que no.'),
    P('u24-zannen', 'ざんねん|zannen です|desu が|ga 、 その|sono ひ|hi は|wa ちょっと|chotto …', 'Qué pena, ese día no puedo', 'ざんねんです (qué pena) deja claro que el plan te apetecía. が une las dos partes: «qué pena, pero…».'),
    P('u24-ikitakatta', 'いきたかった|ikitakatta です|desu', 'Me habría gustado ir', 'いきたい (quiero ir) en pasado: いきたかった. Lo dices después del «no» para que se note que no es por la persona.'),
    P('u24-yotei', 'よてい|yotei が|ga あります|arimasu', 'Ya tengo planes', 'よてい es un plan o un compromiso. No hace falta decir cuál: nadie te lo va a preguntar.'),
    P('u24-matakondo', 'また|mata こんど|kondo おねがいします|onegaishimasu', 'Otra vez será', 'Ojo: muchas veces es un «no» educado. Si de verdad te apetece, propón tú otro día.'),
    P('u24-raishuu', 'らいしゅう|raishuu は|wa どう|dou です|desu か|ka', '¿Qué tal la semana que viene?', 'Proponer otra fecha es la mejor prueba de que el «no» de hoy no es un «no» para siempre.'),
    P('u24-mata', 'また|mata さそって|sasotte ください|kudasai', 'Vuelve a invitarme, ¿vale?', 'La frase que separa un «hoy no» de un «nunca»: anima al otro a volver a intentarlo.'),
    P('u24-nigate', 'カラオケ|karaoke は|wa ちょっと|chotto にがて|nigate で|de …', 'El karaoke no es lo mío', 'にがて es algo que no se te da bien o que te cuesta. Con で al final, la frase se queda a medias y el otro entiende el resto.'),
    P('u24-osake', 'おさけ|osake は|wa あまり|amari のめません|nomemasen', 'No aguanto mucho el alcohol', 'あまり + negativo = «no mucho». En Japón está bien visto beber té o refresco en una cena de grupo.'),
    P('u24-enryo', 'えんりょ|enryo して|shite おきます|okimasu', 'Mejor no, gracias', 'えんりょ es contenerse por educación. Es una forma amable pero firme de rechazar algo que te ofrecen.'),
    P('u24-muzukashii', 'それ|sore は|wa ちょっと|chotto むずかしい|muzukashii です|desu ね|ne', 'Eso lo veo complicado', 'Cuando te lo dicen a ti, casi siempre significa «no». Mejor no insistir.'),
    P('u24-murishinaide', 'むり|muri しないで|shinaide ね|ne', 'No te agobies, ¿vale?', 'むり es forzarse más de la cuenta. Si alguien te dice que no porque va liado, むりしないで le quita presión: no pasa nada.'),
    P('u24-jaamata', 'じゃあ|jaa 、 また|mata こんど|kondo ね|ne', 'Vale, ya quedaremos otro día', 'Cierra el tema con buen rollo y deja la puerta abierta. Con ね suena cercano: es para amigos.'),
  ],
  respond: {
    'u24-l1': [
      { context: 'Una compañera de clase te invita al cine. Antes que nada, agradéceselo.', npc: L('きんようび|kinyoubi 、 えいが|eiga に|ni いきません|ikimasen か|ka 。', '¿Vamos al cine el viernes?'), answer: 'u24-sasotte', wrong: ['u1-douitashimashite', 'u7-jaane'] },
      { context: 'Te proponen cenar esta misma noche y no te apetece. No quieres dar explicaciones.', npc: L('こんばん|konban 、 ごはん|gohan に|ni いきません|ikimasen か|ka 。', '¿Vamos a cenar esta noche?'), answer: 'u24-chotto', wrong: ['u6-zehi', 'u7-tanoshimi'] },
      { context: 'Ya le has dicho que no a la fiesta, pero quieres que sepa que te apetecía.', npc: L('そう|sou です|desu か|ka 。 ざんねん|zannen です|desu 。', 'Vaya, qué pena.'), answer: 'u24-ikitakatta', wrong: ['u7-tanoshimi', 'u24-sasotte'] },
    ],
    'u24-l2': [
      { context: 'Te proponen quedar el sábado, pero ya has quedado con otra gente.', npc: 'u7-doyoubi', answer: 'u24-yotei', wrong: ['u7-daijoubu', 'u6-zehi'] },
      { context: 'Esta semana no puedes, pero te apetece mucho: propón otra fecha.', npc: L('こんしゅう|konshuu は|wa むり|muri です|desu か|ka 。', '¿Esta semana no puedes?'), answer: 'u24-raishuu', wrong: ['u24-matakondo', 'u7-tanoshimi'] },
      { context: 'Un vendedor muy insistente te invita a un evento que no te interesa nada.', npc: L('こんど|kondo の|no イベント|ibento 、 ぜひ|zehi きて|kite ください|kudasai 。', 'Venga a nuestro próximo evento, por favor.'), answer: 'u24-matakondo', wrong: ['u24-mata', 'u6-zehi'] },
    ],
    'u24-l3': [
      { context: 'Tus compañeros quieren ir al karaoke y a ti te da vergüenza cantar.', npc: L('カラオケ|karaoke に|ni いきません|ikimasen か|ka 。', '¿Vamos al karaoke?'), answer: 'u24-nigate', wrong: ['u6-zehi', 'u24-osake'] },
      { context: 'En una cena te ofrecen otra cerveza y tú ya vas bien servido/a.', npc: L('もう|mou いっぱい|ippai どう|dou です|desu か|ka 。', '¿Otra copa?'), answer: 'u24-osake', wrong: ['u24-nigate', 'u4-oishii'] },
      { context: 'Por la calle te ofrecen apuntarte a una visita guiada que no te interesa.', npc: L('いっしょ|issho に|ni どう|dou です|desu か|ka 。', '¿Se apunta?'), answer: 'u24-enryo', wrong: ['u6-zehi', 'u7-tanoshimi'] },
    ],
    'u24-l4': [
      { context: 'Le preguntas a tu casero si puedes tener un gato en el piso.', npc: 'u24-muzukashii', answer: 'u21-wakarimashita', wrong: ['u6-iidesune', 'u7-tanoshimi'] },
      { context: 'Una amiga no puede venir a tu cumpleaños porque está agobiada con el trabajo.', npc: L('ごめん|gomen 、 いま|ima しごと|shigoto が|ga すごく|sugoku いそがしくて|isogashikute …', 'Lo siento, ahora voy fatal de trabajo…'), answer: 'u24-murishinaide', wrong: ['u24-muzukashii', 'u7-tanoshimi'] },
      { context: 'Tu amigo no puede quedar este fin de semana. No pasa nada: ya quedaréis.', npc: L('ごめん|gomen 、 しゅうまつ|shuumatsu は|wa ちょっと|chotto …', 'Perdona, este finde…'), answer: 'u24-jaamata', wrong: ['u6-zehi', 'u24-muzukashii'] },
    ],
  },
  turns: {
    'u24-c': [
      { npc: L('こんど|kondo の|no きんようび|kinyoubi 、 みんな|minna で|de カラオケ|karaoke に|ni いきません|ikimasen か|ka 。', 'El viernes vamos todos al karaoke. ¿Te vienes?') },
      { me: { answer: 'u24-sasotte', wrong: ['u1-douitashimashite', 'u24-muzukashii'], hint: 'Primero, agradécele la invitación.' } },
      { npc: L('いっしょ|issho に|ni うたいましょう|utaimashou よ|yo ！', '¡Venga, cantamos juntos!') },
      { me: { answer: 'u24-nigate', wrong: ['u6-zehi', 'u24-murishinaide'], hint: 'Cantar delante de gente no es lo tuyo.' } },
      { npc: L('そう|sou です|desu か|ka 。 じゃあ|jaa 、 その|sono あと|ato 、 のみ|nomi に|ni いきません|ikimasen か|ka 。', 'Vaya. ¿Y si vamos a tomar algo después?') },
      { me: { answer: 'u24-osake', wrong: ['u24-yotei', 'u7-tanoshimi'], hint: 'Casi no bebes.' } },
      { npc: L('あ|a 、 そう|sou なん|nan です|desu ね|ne 。 ざんねん|zannen です|desu 。', 'Ah, vaya. Qué pena.') },
      { me: { answer: 'u24-raishuu', wrong: ['u24-enryo', 'u24-chotto'], hint: 'Te cae bien: propón quedar otro día.' } },
      { npc: L('らいしゅう|raishuu ？ いい|ii です|desu ね|ne ！ なに|nani を|o しましょう|shimashou か|ka 。', '¿La semana que viene? ¡Genial! ¿Qué hacemos?') },
      { me: { answer: L('ラーメン|raamen を|o たべ|tabe に|ni いきません|ikimasen か|ka 。', '¿Vamos a comer ramen?'), wrong: ['u24-yotei', 'u24-muzukashii'], hint: 'Te apetece un ramen.', phrase: null } },
      { npc: L('いい|ii です|desu ね|ne 。 たのしみ|tanoshimi です|desu ！', '¡Buena idea! ¡Qué ganas!') },
      { me: { answer: L('じゃあ|jaa 、 また|mata らいしゅう|raishuu 。', 'Hasta la semana que viene, entonces.'), wrong: ['u24-chotto', 'u24-enryo'], phrase: 'u1-jaamata' } },
    ],
  },
};

export default text;
