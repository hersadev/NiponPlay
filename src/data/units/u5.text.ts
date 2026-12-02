import type { LineText } from '../../types';
import { L, P } from '../line';

/** Texto de la línea u5: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u5-eki', 'えき|eki は|wa どこ|doko です|desu か|ka', '¿Dónde está la estación?'),
    P('u5-toire', 'トイレ|toire は|wa どこ|doko です|desu か|ka', '¿Dónde está el baño?'),
    P('u5-asoko', 'あそこ|asoko です|desu', 'Está allí'),
    P('u5-massugu', 'まっすぐ|massugu いって|itte ください|kudasai', 'Siga recto'),
    P('u5-migi', 'みぎ|migi に|ni まがって|magatte ください|kudasai', 'Gire a la derecha'),
    P('u5-hidari', 'ひだり|hidari に|ni まがって|magatte ください|kudasai', 'Gire a la izquierda'),
    P('u5-chikai', 'ちかい|chikai です|desu か|ka', '¿Está cerca?'),
    P('u5-tooi', 'ちょっと|chotto とおい|tooi です|desu', 'Está un poco lejos'),
    P('u5-gofun', 'あるいて|aruite ごふん|gofun です|desu', 'Son cinco minutos a pie'),
    P('u5-mayoimashita', 'みち|michi に|ni まよいました|mayoimashita', 'Me he perdido', 'まよいました es el pasado de まよいます (perderse, no saber por dónde ir).'),
    P('u5-kokowa', 'ここ|koko は|wa どこ|doko です|desu か|ka', '¿Dónde estoy?', 'Literalmente, «¿qué sitio es este?». Enséñale el mapa del móvil a quien se lo preguntes.'),
    P('u5-chizu', 'この|kono ちず|chizu で|de おしえて|oshiete ください|kudasai', 'Enséñemelo en el mapa, por favor', 'おしえて ください es «enséñeme» o «dígame». Con un mapa delante, las indicaciones se entienden mucho mejor.'),
  ],
  respond: {
    'u5-l1': [
      { context: 'Te preguntan por el baño, que se ve al fondo.', npc: 'u5-toire', answer: 'u5-asoko', wrong: ['u5-eki', 'u4-kore'] },
    ],
    'u5-l2': [
      { context: 'La estación queda a la derecha.', npc: 'u5-eki', answer: 'u5-migi', wrong: ['u5-hidari', 'u5-toire'] },
      { context: 'La estación queda a la izquierda.', npc: 'u5-eki', answer: 'u5-hidari', wrong: ['u5-migi', 'u4-ikura'] },
    ],
    'u5-l3': [
      { context: 'Está a cinco minutos andando.', npc: 'u5-chikai', answer: 'u5-gofun', wrong: ['u5-toire', 'u4-oishii'] },
      { context: 'Está a media hora en autobús.', npc: 'u5-chikai', answer: 'u5-tooi', wrong: ['u5-asoko', 'u5-gofun'] },
    ],
    'u5-l4': [
      { context: 'Llevas un rato dando vueltas y no sabes volver al hotel.', npc: L('どう|dou しました|shimashita か|ka 。', '¿Qué le ocurre?'), answer: 'u5-mayoimashita', wrong: ['u5-asoko', 'u5-gofun'] },
      { context: 'Sales del metro y no tienes ni idea de en qué parte de la ciudad estás.', npc: L('なにか|nanika おさがし|osagashi です|desu か|ka 。', '¿Busca algo?'), answer: 'u5-kokowa', wrong: ['u5-toire', 'u5-tooi'] },
      {
        context: 'Te explican el camino, pero preferirías verlo.',
        npc: L('えき|eki は|wa あの|ano かど|kado を|o みぎ|migi です|desu よ|yo 。', 'La estación está girando a la derecha en aquella esquina.'),
        answer: 'u5-chizu',
        wrong: ['u4-itadakimasu', 'u5-mayoimashita'],
      },
    ],
  },
  turns: {
    'u5-c': [
        { me: { answer: L('すみません|sumimasen 。 えき|eki は|wa どこ|doko です|desu か|ka 。', 'Disculpe, ¿dónde está la estación?'), wrong: ['u4-irasshaimase', 'u5-asoko'], hint: 'Llama su atención y pregunta.', phrase: 'u5-eki' } },
        { npc: L('えき|eki です|desu か|ka 。 まっすぐ|massugu いって|itte 、 みぎ|migi に|ni まがって|magatte ください|kudasai 。', '¿La estación? Siga recto y gire a la derecha.') },
        { me: { answer: 'u5-chikai', wrong: ['u5-hidari', 'u1-oyasumi'], hint: 'Quieres saber si está cerca.' } },
        { npc: L('はい|hai 、 あるいて|aruite ごふん|gofun です|desu 。 しんごう|shingou を|o わたって|watatte …', 'Sí, cinco minutos a pie. Cruzando el semáforo…') },
        { me: { answer: 'u21-yukkuri', wrong: ['u4-oishii', 'u3-sukoshi'], hint: 'Habla demasiado rápido.' } },
        { npc: L('まっすぐ|massugu 、 それから|sorekara みぎ|migi 。', 'Recto, y luego a la derecha.') },
        { me: { answer: 'u1-arigatou', wrong: ['u1-douitashimashite', 'u4-itadakimasu'], hint: 'Ahora sí lo has entendido.' } },
        { npc: L('どういたしまして|douitashimashite 。 きをつけて|kiotsukete 。', 'De nada. ¡Vaya con cuidado!') },
        { me: { answer: 'u1-sayounara', wrong: ['u1-ohayou', 'u21-mouichido'] } },
    ],
  },
};

export default text;
